import express from 'express';

import {
  addEmployee,
  getEmployees,
  searchEmployees,
  updateEmployeeScore,
  deleteEmployee
} from '../controllers/employeeController.js';

const router = express.Router();

router.post('/', addEmployee);

router.get('/', getEmployees);

router.get('/search', searchEmployees);

router.put('/:id', updateEmployeeScore);

router.delete('/:id', deleteEmployee);

export default router;