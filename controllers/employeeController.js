import Employee from '../models/Employee.js';

export const addEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);

    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();

    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const searchEmployees = async (req, res) => {
  try {
    const department = req.query.department;

    const employees = await Employee.find({
      department
    });

    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateEmployeeScore = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    employee.performanceScore = req.body.performanceScore;

    await employee.save();

    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);

    res.json({ message: 'Employee Deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};