import express from 'express';
import { getProjectsGeoJson } from '../controllers/projects.controller.js';

const router = express.Router();

router.get('/geojson', getProjectsGeoJson);

export default router;