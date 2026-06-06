from rest_framework.permissions import BasePermission

from authentication.models import User


class HasRolePermission(BasePermission):
    role = None

    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and request.user.role == self.role
        )


class IsAdminRole(HasRolePermission):
    role = User.Role.ADMIN


class IsProcurementOfficerRole(HasRolePermission):
    role = User.Role.PROCUREMENT_OFFICER


class IsVendorRole(HasRolePermission):
    role = User.Role.VENDOR


class IsManagerApproverRole(HasRolePermission):
    role = User.Role.MANAGER_APPROVER
