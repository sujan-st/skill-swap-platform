const ResourceFile = require('../models/ResourceFile');

// @desc Get resources list
// @route GET /api/resources
exports.getResources = async (req, res) => {
  try {
    const { skillName, search } = req.query;
    let query = {};
    if (skillName && skillName !== 'All') query.skillName = skillName;
    if (search) query.title = { $regex: search, $options: 'i' };

    const resources = await ResourceFile.find(query)
      .populate('uploadedBy', 'name profilePhoto')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: resources.length, resources });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Upload resource (PDF, Note, Document file or URL)
// @route POST /api/resources
exports.uploadResource = async (req, res) => {
  try {
    const { title, description, skillName, fileUrl, fileType } = req.body;

    let finalFileUrl = fileUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
    let fileName = `${title.toLowerCase().replace(/\s+/g, '_')}.pdf`;
    let fileSize = '1.5 MB';

    if (req.file) {
      finalFileUrl = `/uploads/${req.file.filename}`;
      fileName = req.file.originalname;
      fileSize = `${(req.file.size / (1024 * 1024)).toFixed(1)} MB`;
    }

    const resource = await ResourceFile.create({
      title,
      description: description || '',
      skillName: skillName || 'General',
      fileUrl: finalFileUrl,
      fileName,
      fileSize,
      fileType: fileType || 'pdf',
      uploadedBy: req.user._id
    });

    const populated = await ResourceFile.findById(resource._id).populate('uploadedBy', 'name profilePhoto');

    res.status(201).json({ success: true, resource: populated, message: 'Study Resource / Note uploaded successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
