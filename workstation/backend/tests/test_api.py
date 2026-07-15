from fastapi.testclient import TestClient

from app.main import app


def _login(client: TestClient, email: str, password: str) -> None:
    response = client.post('/api/auth/login', json={'email': email, 'password': password})
    assert response.status_code == 200
    assert response.json()['user']['email'] == email


def test_health_login_and_model_metadata() -> None:
    client = TestClient(app)
    health = client.get('/api/health')
    assert health.status_code == 200
    assert health.json()['model_available'] is True
    assert health.json()['authentication'] == 'enabled'

    unauthenticated = client.get('/api/model')
    assert unauthenticated.status_code == 401

    _login(client, 'radiologist@neurovista.local', 'Radio123!')
    model = client.get('/api/model')
    assert model.status_code == 200
    assert model.json()['input_shape'] == ['batch', 4, 96, 128, 128]
    assert model.json()['segmentation_threshold'] == 0.65


def test_role_based_admin_access() -> None:
    radiologist = TestClient(app)
    _login(radiologist, 'radiologist@neurovista.local', 'Radio123!')
    assert radiologist.get('/api/admin/users').status_code == 403

    admin = TestClient(app)
    _login(admin, 'admin@neurovista.local', 'Admin123!')
    users = admin.get('/api/admin/users')
    assert users.status_code == 200
    roles = {user['role'] for user in users.json()}
    assert {'admin', 'radiologist', 'doctor_surgeon', 'researcher_student'} <= roles
