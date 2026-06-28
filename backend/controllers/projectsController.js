// backend/controllers/projectsController.js
const ProjectsModel = require('../models/projectsModel');

const getProjects = async (req, res) => {
    try {
        const projects = await ProjectsModel.getAllProjects();
        res.status(200).json({ success: true, count: projects.length, data: projects });
    } catch (error) {
        console.error('Error fetching projects:', error.message);
        res.status(500).json({ success: false, message: 'Server error while fetching projects' });
    }
};

const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;
        const project = await ProjectsModel.getProjectById(id);

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        res.status(200).json({ success: true, data: project });
    } catch (error) {
        console.error('Error fetching project:', error.message);
        res.status(500).json({ success: false, message: 'Server error while fetching project' });
    }
};

module.exports = { getProjects, getProjectById };
