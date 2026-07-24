const Session = require('../models/Session');
const User = require('../models/User');
const Notification = require('../models/Notification');

// @desc Book a skill session
// @route POST /api/sessions
exports.bookSession = async (req, res) => {
  try {
    const { studentId, skillName, topic, scheduledDate, startTime, durationMinutes, meetingType, notes } = req.body;
    const mentorId = req.user._id;

    // Generate room link or Google Meet link
    const roomCode = Math.random().toString(36).substring(2, 10);
    const meetingLink = meetingType === 'google_meet' 
      ? `https://meet.google.com/lookup/${roomCode}`
      : `${process.env.CLIENT_URL || 'http://localhost:5173'}/call/${roomCode}`;

    const session = await Session.create({
      mentor: mentorId,
      student: studentId,
      skillName,
      topic,
      scheduledDate,
      startTime,
      durationMinutes: durationMinutes || 60,
      meetingType: meetingType || 'webrtc',
      meetingLink,
      notes: notes || ''
    });

    // Notify Student
    await Notification.create({
      user: studentId,
      sender: mentorId,
      type: 'session_booked',
      title: 'Session Scheduled!',
      message: `${req.user.name} scheduled a "${topic}" session for ${skillName} on ${new Date(scheduledDate).toLocaleDateString()}.`,
      link: '/sessions'
    });

    res.status(201).json({ success: true, session, message: 'Session booked successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get user sessions (as mentor or student)
// @route GET /api/sessions
exports.getUserSessions = async (req, res) => {
  try {
    const userId = req.user._id;
    const sessions = await Session.find({
      $or: [{ mentor: userId }, { student: userId }]
    })
      .populate('mentor', 'name email profilePhoto occupation country stats')
      .populate('student', 'name email profilePhoto occupation country stats')
      .sort({ scheduledDate: -1 });

    res.json({ success: true, sessions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update Session Status (e.g. mark completed)
// @route PUT /api/sessions/:id/status
exports.updateSessionStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;
    const session = await Session.findById(req.params.id);

    if (!session) return res.status(404).json({ success: false, message: 'Session not found' });

    session.status = status;
    if (notes) session.notes = notes;
    await session.save();

    // If marked completed, update stats and XP for both mentor & student!
    if (status === 'completed') {
      const mentor = await User.findById(session.mentor);
      const student = await User.findById(session.student);

      const hours = Math.ceil(session.durationMinutes / 60);

      if (mentor) {
        mentor.stats.totalSessions += 1;
        mentor.stats.teachingHours += hours;
        mentor.stats.xp += 50; // 50 XP for teaching!
        if (mentor.stats.xp >= mentor.stats.level * 200) mentor.stats.level += 1;
        await mentor.save();
      }

      if (student) {
        student.stats.totalSessions += 1;
        student.stats.learningHours += hours;
        student.stats.xp += 30; // 30 XP for learning!
        if (student.stats.xp >= student.stats.level * 200) student.stats.level += 1;
        await student.save();
      }

      // Send feedback reminder notification to student
      await Notification.create({
        user: session.student,
        sender: session.mentor,
        type: 'session_completed',
        title: 'Session Completed! 🌟',
        message: `Your session on "${session.topic}" is complete. Leave feedback for your mentor!`,
        link: '/sessions'
      });
    }

    res.json({ success: true, session, message: `Session status updated to ${status}` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
