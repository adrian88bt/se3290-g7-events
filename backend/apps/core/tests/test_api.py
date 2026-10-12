import pytest
from django.db import connection


@pytest.mark.django_db
def test_health_reports_ok(client):
    response = client.get("/api/v1/health/")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


@pytest.mark.django_db
def test_openapi_schema_is_served(client):
    response = client.get("/api/v1/schema/")

    assert response.status_code == 200


@pytest.mark.django_db
def test_postgres_extensions_installed():
    with connection.cursor() as cursor:
        cursor.execute("SELECT extname FROM pg_extension")
        installed = {row[0] for row in cursor.fetchall()}

    assert {"btree_gist", "vector"} <= installed
