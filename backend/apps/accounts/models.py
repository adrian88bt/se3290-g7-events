from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    """Project user model.

    Defined before the first migration so NetID, directory attributes, and
    org-scoped roles can be added later without swapping the user model.
    """
