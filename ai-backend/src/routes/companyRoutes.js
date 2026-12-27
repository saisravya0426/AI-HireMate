import express from 'express';
import { getCompanies, getCompanyBySlug, getJobRoleDetails } from '../controllers/companyController.js';

const router = express.Router();

router.get('/', getCompanies);
router.get('/:slug', getCompanyBySlug);
router.get('/roles/:roleId', getJobRoleDetails);

export default router;
