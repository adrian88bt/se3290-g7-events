from django.contrib.postgres.operations import BtreeGistExtension, CreateExtension
from django.db import migrations


class Migration(migrations.Migration):
    """Enable the PostgreSQL extensions the platform relies on.

    - btree_gist: exclusion constraints, e.g. non-overlapping officer terms (SRS FR-6.7).
    - vector (pgvector): event embeddings for semantic search (SRS FR-1.4).
    """

    initial = True

    dependencies = []

    operations = [
        BtreeGistExtension(),
        CreateExtension("vector"),
    ]
