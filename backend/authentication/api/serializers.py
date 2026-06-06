import base64
import uuid

from django.contrib.auth import authenticate, get_user_model
from django.core.files.base import ContentFile
from rest_framework import serializers


User = get_user_model()


class Base64ImageField(serializers.ImageField):
    def to_internal_value(self, data):
        if isinstance(data, str) and data.startswith("data:image"):
            try:
                header, encoded = data.split(";base64,", 1)
            except ValueError as exc:
                raise serializers.ValidationError("Invalid image data.") from exc

            extension = header.split("/")[-1] or "png"
            decoded_file = base64.b64decode(encoded)
            data = ContentFile(
                decoded_file,
                name=f"{uuid.uuid4().hex}.{extension}",
            )

        return super().to_internal_value(data)


class UserSerializer(serializers.ModelSerializer):
    firstName = serializers.CharField(source="first_name", read_only=True)
    lastName = serializers.CharField(source="last_name", read_only=True)
    avatarUrl = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "firstName",
            "lastName",
            "phone",
            "role",
            "country",
            "avatar",
            "avatarUrl",
        ]
        read_only_fields = fields

    def get_avatarUrl(self, obj):
        if not obj.avatar:
            return None

        request = self.context.get("request")
        url = obj.avatar.url
        return request.build_absolute_uri(url) if request else url


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(min_length=8, write_only=True)
    avatar = Base64ImageField(required=False, allow_null=True)

    class Meta:
        model = User
        fields = [
            "first_name",
            "last_name",
            "email",
            "phone",
            "role",
            "country",
            "password",
            "avatar",
        ]

    def create(self, validated_data):
        email = validated_data.pop("email").lower()
        username = email.split("@")[0]
        base_username = username
        counter = 1

        while User.objects.filter(username=username).exists():
            username = f"{base_username}{counter}"
            counter += 1

        password = validated_data.pop("password")
        user = User(username=username, email=email, **validated_data)
        user.set_password(password)
        user.save()
        return user


class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        username_or_email = attrs["username"]
        password = attrs["password"]
        username = username_or_email

        if "@" in username_or_email:
            try:
                username = User.objects.get(email__iexact=username_or_email).username
            except User.DoesNotExist:
                pass

        user = authenticate(
            request=self.context.get("request"),
            username=username,
            password=password,
        )

        if not user:
            raise serializers.ValidationError("Invalid username/email or password.")

        if not user.is_active:
            raise serializers.ValidationError("This account is disabled.")

        attrs["user"] = user
        return attrs
