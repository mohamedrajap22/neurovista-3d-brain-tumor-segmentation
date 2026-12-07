from __future__ import annotations

import json

import numpy as np

from app.services.visualization import build_mesh_json


def test_patient_surface_is_derived_from_input_and_faces_are_complete(tmp_path):
    coords = np.indices((68, 72, 64))
    brain = (((coords[0] - 34) / 24) ** 2 + ((coords[1] - 36) / 25) ** 2 + ((coords[2] - 32) / 23) ** 2) < 1
    tumour = (((coords[0] - 39) / 7) ** 2 + ((coords[1] - 40) / 8) ** 2 + ((coords[2] - 30) / 9) ** 2) < 1
    modalities = np.stack([brain.astype(np.float32)] * 4)
    destination = tmp_path / 'patient_mesh.json'

    metadata = build_mesh_json(modalities, tumour, (1.0, 1.0, 1.0), destination)
    data = json.loads(destination.read_text())

    assert metadata['brain_available']
    assert metadata['tumour_available']
    for part in ('brain', 'tumour'):
        vertices = data[part]['vertices']
        faces = data[part]['faces']
        assert len(vertices) > 10
        assert len(faces) > 10
        assert len({vertex for triangle in faces for vertex in triangle}) == len(vertices)
