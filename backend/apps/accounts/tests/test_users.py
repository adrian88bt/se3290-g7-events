import pytest
from django.contrib.auth import get_user_model

from .factories import UserFactory


def test_custom_user_model_is_active():
    assert get_user_model()._meta.label == "accounts.User"


@pytest.mark.django_db
def test_user_factory_creates_user_with_password():
    user = UserFactory()
    user.save()

    assert user.pk is not None
    assert user.check_password("password")
