/**
 * Employer Dashboard - Manage worker and equipment selections with cost calculation
 */
import React, { useState, useEffect } from 'react';
import { mockAPI, workers, equipment } from '../utils/mockData';
import Card from '../components/Card';
import Button from '../components/Button';

const EmployerDashboard = () => {
  const [workersList, setWorkersList] = useState([]);
  const [equipmentList, setEquipmentList] = useState([]);
  const [selectedWorkers, setSelectedWorkers] = useState([]);
  const [selectedEquipment, setSelectedEquipment] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [projectDuration, setProjectDuration] = useState(1); // days
  const [employerInfo, setEmployerInfo] = useState({
    companyName: '',
    projectName: '',
    projectLocation: '',
    contactEmail: '',
    phone: ''
  });
  
  // Project execution states
  const [savedProjects, setSavedProjects] = useState([]);
  const [activeProject, setActiveProject] = useState(null);
  const [projectStatus, setProjectStatus] = useState('planning'); // planning, active, completed
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
  
  // Attendance tracking
  const [attendanceRecords, setAttendanceRecords] = useState({});
  
  // Ratings
  const [workerRatings, setWorkerRatings] = useState({});
  
  // Notes per worker
  const [workerNotes, setWorkerNotes] = useState({});
  
  // Issues
  const [workerIssues, setWorkerIssues] = useState({});
  
  // Timeline events
  const [timelineEvents, setTimelineEvents] = useState({});
  
  // Proof of work images
  const [proofImages, setProofImages] = useState({});
  
  // Payment tracking
  const [payments, setPayments] = useState({});
  
  // Rehire modal
  const [showRehireModal, setShowRehireModal] = useState(false);
  const [rehireWorkers, setRehireWorkers] = useState([]);

  // Attendance types
  const attendanceTypes = {
    present: { label: 'Present', icon: '✅', color: 'bg-green-100 text-green-800' },
    late: { label: 'Late', icon: '⏰', color: 'bg-yellow-100 text-yellow-800' },
    absent: { label: 'Absent', icon: '❌', color: 'bg-red-100 text-red-800' },
    leave: { label: 'Leave', icon: '🏖️', color: 'bg-blue-100 text-blue-800' },
    halfDay: { label: 'Half Day', icon: '⚠️', color: 'bg-orange-100 text-orange-800' }
  };

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      const workersData = await mockAPI.getWorkers();
      const equipmentData = await mockAPI.getEquipment();
      
      // Load from localStorage
      const savedWorkers = JSON.parse(localStorage.getItem('workhiveWorkers') || '[]');
      const savedEquipment = JSON.parse(localStorage.getItem('workhiveEquipment') || '[]');
      
      setWorkersList([...workersData, ...savedWorkers]);
      setEquipmentList([...equipmentData, ...savedEquipment]);
      
      // Load saved projects
      const projects = JSON.parse(localStorage.getItem('employerProjects') || '[]');
      setSavedProjects(projects);
      
      // Load saved selections
      const savedWorkerSelections = JSON.parse(localStorage.getItem('employerSelectedWorkers') || '[]');
      const savedEquipmentSelections = JSON.parse(localStorage.getItem('employerSelectedEquipment') || '[]');
      const savedEmployerInfo = JSON.parse(localStorage.getItem('employerInfo') || '{}');
      
      setSelectedWorkers(savedWorkerSelections);
      setSelectedEquipment(savedEquipmentSelections);
      if (savedEmployerInfo.companyName) {
        setEmployerInfo(savedEmployerInfo);
      }
      
      // Load persisted execution data
      setAttendanceRecords(JSON.parse(localStorage.getItem('attendanceRecords') || '{}'));
      setWorkerRatings(JSON.parse(localStorage.getItem('workerRatings') || '{}'));
      setWorkerNotes(JSON.parse(localStorage.getItem('workerNotes') || '{}'));
      setWorkerIssues(JSON.parse(localStorage.getItem('workerIssues') || '{}'));
      setTimelineEvents(JSON.parse(localStorage.getItem('timelineEvents') || '{}'));
      setProofImages(JSON.parse(localStorage.getItem('proofImages') || '{}'));
      setPayments(JSON.parse(localStorage.getItem('payments') || '{}'));
      
      setLoading(false);
    };

    loadData();
  }, []);

  // Save selections whenever they change
  useEffect(() => {
    localStorage.setItem('employerSelectedWorkers', JSON.stringify(selectedWorkers));
  }, [selectedWorkers]);

  useEffect(() => {
    localStorage.setItem('employerSelectedEquipment', JSON.stringify(selectedEquipment));
  }, [selectedEquipment]);

  useEffect(() => {
    localStorage.setItem('employerInfo', JSON.stringify(employerInfo));
  }, [employerInfo]);

  // Persist execution data
  useEffect(() => {
    localStorage.setItem('attendanceRecords', JSON.stringify(attendanceRecords));
  }, [attendanceRecords]);

  useEffect(() => {
    localStorage.setItem('workerRatings', JSON.stringify(workerRatings));
  }, [workerRatings]);

  useEffect(() => {
    localStorage.setItem('workerNotes', JSON.stringify(workerNotes));
  }, [workerNotes]);

  useEffect(() => {
    localStorage.setItem('workerIssues', JSON.stringify(workerIssues));
  }, [workerIssues]);

  useEffect(() => {
    localStorage.setItem('timelineEvents', JSON.stringify(timelineEvents));
  }, [timelineEvents]);

  useEffect(() => {
    localStorage.setItem('proofImages', JSON.stringify(proofImages));
  }, [proofImages]);

  useEffect(() => {
    localStorage.setItem('payments', JSON.stringify(payments));
  }, [payments]);

  // Calculate costs based on actual attendance
  const calculateWorkerCost = () => {
    return selectedWorkers.reduce((total, worker) => {
      const attendance = attendanceRecords[worker.id] || {};
      const presentDays = Object.values(attendance).filter(a => a === 'present' || a === 'late').length;
      const halfDays = Object.values(attendance).filter(a => a === 'halfDay').length;
      return total + (worker.price * (presentDays + halfDays * 0.5));
    }, 0);
  };

  const calculateTotalPayable = () => {
    const deductions = Object.values(workerIssues).flat().reduce((sum, issue) => {
      return sum + (issue.deduction || 0);
    }, 0);
    return calculateTotalCost() - deductions;
  };

  // Get average rating for worker
  const getAverageRating = (workerId) => {
    const ratings = workerRatings[workerId] || {};
    const values = Object.values(ratings);
    if (values.length === 0) return 0;
    return (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);
  };

  const calculateEquipmentCost = () => {
    return selectedEquipment.reduce((total, item) => {
      return total + (item.price * item.quantity * projectDuration);
    }, 0);
  };

  const calculateTotalCost = () => {
    return calculateWorkerCost() + calculateEquipmentCost();
  };

  // Toggle worker selection
  const toggleWorkerSelection = (worker) => {
    setSelectedWorkers(prev => {
      const exists = prev.find(w => w.id === worker.id);
      if (exists) {
        return prev.filter(w => w.id !== worker.id);
      } else {
        return [...prev, { ...worker, days: projectDuration }];
      }
    });
  };

  // Toggle equipment selection
  const toggleEquipmentSelection = (item) => {
    setSelectedEquipment(prev => {
      const exists = prev.find(e => e.id === item.id);
      if (exists) {
        return prev.filter(e => e.id !== item.id);
      } else {
        return [...prev, { ...item, quantity: 1 }];
      }
    });
  };

  // Update equipment quantity
  const updateEquipmentQuantity = (itemId, quantity) => {
    if (quantity < 1) return;
    setSelectedEquipment(prev => 
      prev.map(item => 
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  // Remove worker from selection
  const removeWorker = (workerId) => {
    setSelectedWorkers(prev => prev.filter(w => w.id !== workerId));
  };

  // Remove equipment from selection
  const removeEquipment = (itemId) => {
    setSelectedEquipment(prev => prev.filter(e => e.id !== itemId));
  };

  // Handle employer info change
  const handleInfoChange = (e) => {
    setEmployerInfo(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Save project
  const saveProject = () => {
    const project = {
      id: Date.now(),
      employerInfo,
      selectedWorkers,
      selectedEquipment,
      projectDuration,
      totalCost: calculateTotalCost(),
      status: 'planning',
      createdAt: new Date().toISOString()
    };
    
    const updatedProjects = [...savedProjects, project];
    setSavedProjects(updatedProjects);
    localStorage.setItem('employerProjects', JSON.stringify(updatedProjects));
    setActiveProject(project);
    alert('Project saved! You can now start execution mode.');
  };

  // Export selection as quote
  const exportQuote = () => {
    const quote = `
WORKHIVE - PROJECT QUOTE
========================

Company: ${employerInfo.companyName || 'N/A'}
Project: ${employerInfo.projectName || 'N/A'}
Duration: ${projectDuration} days
Date: ${new Date().toLocaleDateString()}

SELECTED WORKERS (${selectedWorkers.length})
-------------------
${selectedWorkers.map(w => `- ${w.name} (${w.category}): ₹${w.price}/day × ${projectDuration} days = ₹${w.price * projectDuration}`).join('\n')}

Worker Subtotal: ₹${calculateWorkerCost()}

SELECTED EQUIPMENT (${selectedEquipment.length})
--------------------
${selectedEquipment.map(e => `- ${e.name} (${e.category}): ₹${e.price}/day × ${e.quantity} units × ${projectDuration} days = ₹${e.price * e.quantity * projectDuration}`).join('\n')}

Equipment Subtotal: ₹${calculateEquipmentCost()}

========================
TOTAL ESTIMATED COST: ₹${calculateTotalCost()}
========================

Note: Prices are estimates and may vary based on availability.
Contact WorkHive for final pricing and booking confirmation.
    `;
    
    const blob = new Blob([quote], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `WorkHive_Quote_${employerInfo.projectName || 'Project'}_${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
  };

  // Start project execution
  const startProjectExecution = () => {
    setProjectStatus('active');
    setActiveTab('workers-detail');
  };

  // Mark attendance
  const markAttendance = (workerId, date, type) => {
    setAttendanceRecords(prev => ({
      ...prev,
      [workerId]: {
        ...prev[workerId],
        [date]: type
      }
    }));
  };

  // Rate worker
  const rateWorker = (workerId, dimension, rating) => {
    setWorkerRatings(prev => ({
      ...prev,
      [workerId]: {
        ...prev[workerId],
        [dimension]: rating
      }
    }));
  };

  // Add note
  const addNote = (workerId, note) => {
    const noteObj = {
      id: Date.now(),
      text: note,
      date: new Date().toISOString(),
      author: 'Employer'
    };
    setWorkerNotes(prev => ({
      ...prev,
      [workerId]: [...(prev[workerId] || []), noteObj]
    }));
  };

  // Report issue
  const reportIssue = (workerId, issueType, description, deduction = 0) => {
    const issue = {
      id: Date.now(),
      type: issueType,
      description,
      deduction,
      date: new Date().toISOString(),
      status: 'open'
    };
    setWorkerIssues(prev => ({
      ...prev,
      [workerId]: [...(prev[workerId] || []), issue]
    }));
  };

  // Add timeline event
  const addTimelineEvent = (date, time, event, category = 'general') => {
    const eventObj = {
      id: Date.now(),
      time,
      event,
      category
    };
    setTimelineEvents(prev => ({
      ...prev,
      [date]: [...(prev[date] || []), eventObj]
    }));
  };

  // Handle image upload
  const handleImageUpload = (workerId, type, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProofImages(prev => ({
          ...prev,
          [workerId]: {
            ...prev[workerId],
            [type]: [...(prev[workerId]?.[type] || []), reader.result]
          }
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Update payment
  const updatePayment = (workerId, amount, status, type = 'regular') => {
    setPayments(prev => ({
      ...prev,
      [workerId]: {
        ...(prev[workerId] || {}),
        total: (prev[workerId]?.total || 0) + amount,
        [type]: amount,
        status
      }
    }));
  };

  // Generate report
  const generateReport = () => {
    return {
      projectName: employerInfo.projectName,
      companyName: employerInfo.companyName,
      duration: projectDuration,
      workers: selectedWorkers.map(w => ({
        name: w.name,
        category: w.category,
        attendance: attendanceRecords[w.id] || {},
        ratings: workerRatings[w.id] || {},
        notes: workerNotes[w.id] || [],
        issues: workerIssues[w.id] || []
      })),
      totalCost: calculateTotalCost(),
      totalPayable: calculateTotalPayable(),
      generatedAt: new Date().toISOString()
    };
  };

  // Rehire workers
  const rehireWorkersFromProject = (project) => {
    setRehireWorkers(project.selectedWorkers);
    setShowRehireModal(true);
  };

  const confirmRehire = () => {
    setSelectedWorkers(rehireWorkers);
    setProjectStatus('planning');
    setActiveTab('overview');
    setShowRehireModal(false);
    alert('Workers added to new project! Update project details and save.');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-graphite-900 mb-2">
          {projectStatus === 'planning' ? 'Employer Dashboard' : 'Project Execution'}
        </h1>
        <p className="text-gray-600">
          {projectStatus === 'planning' 
            ? 'Select workers and equipment for your project'
            : 'Manage active project with attendance, ratings & reports'
          }
        </p>
      </div>

      {/* Employer Info Card */}
      <Card className="mb-8">
        <div className="flex flex-wrap items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-graphite-900">Project Information</h2>
          {projectStatus === 'planning' && selectedWorkers.length > 0 && (
            <Button variant="primary" onClick={saveProject}>
              💾 Save Project
            </Button>
          )}
          {projectStatus === 'planning' && activeProject && (
            <Button variant="secondary" onClick={startProjectExecution}>
              ▶️ Start Execution
            </Button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={employerInfo.companyName}
              onChange={handleInfoChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Your company name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Project Name</label>
            <input
              type="text"
              name="projectName"
              value={employerInfo.projectName}
              onChange={handleInfoChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Project name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Project Location</label>
            <input
              type="text"
              name="projectLocation"
              value={employerInfo.projectLocation}
              onChange={handleInfoChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="Project location"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
            <input
              type="email"
              name="contactEmail"
              value={employerInfo.contactEmail}
              onChange={handleInfoChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="email@company.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={employerInfo.phone}
              onChange={handleInfoChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="+91 1234567890"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Duration: {projectDuration} days</label>
            <input
              type="range"
              min="1"
              max="30"
              value={projectDuration}
              onChange={(e) => setProjectDuration(parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200">
        {['overview', 'planning', 'workers', 'equipment', 'attendance', 'timeline', 'reports', 'payments'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === tab
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 hover:text-primary'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div>
          {/* Cost Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
              <div className="text-center">
                <div className="text-3xl mb-2">👷</div>
                <div className="text-2xl font-bold text-primary-600 mb-1">{selectedWorkers.length}</div>
                <div className="text-gray-700 font-medium">Selected Workers</div>
                <div className="text-xl font-bold text-gray-900 mt-2">₹{calculateWorkerCost().toLocaleString()}</div>
                <div className="text-sm text-gray-600">Actual cost</div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100">
              <div className="text-center">
                <div className="text-3xl mb-2">🔧</div>
                <div className="text-2xl font-bold text-green-600 mb-1">{selectedEquipment.length}</div>
                <div className="text-gray-700 font-medium">Equipment Items</div>
                <div className="text-xl font-bold text-gray-900 mt-2">₹{calculateEquipmentCost().toLocaleString()}</div>
                <div className="text-sm text-gray-600">for {projectDuration} days</div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
              <div className="text-center">
                <div className="text-3xl mb-2">💰</div>
                <div className="text-xl font-bold text-purple-600 mb-1">Total Cost</div>
                <div className="text-2xl font-bold text-gray-900 mt-2">₹{calculateTotalCost().toLocaleString()}</div>
                <div className="text-sm text-gray-600">Estimated</div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
              <div className="text-center">
                <div className="text-3xl mb-2">💵</div>
                <div className="text-xl font-bold text-orange-600 mb-1">Total Payable</div>
                <div className="text-2xl font-bold text-gray-900 mt-2">₹{calculateTotalPayable().toLocaleString()}</div>
                <div className="text-sm text-gray-600">After deductions</div>
              </div>
            </Card>
          </div>

          {/* Selected Items Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Selected Workers */}
            <Card>
              <h3 className="text-xl font-bold mb-4 text-graphite-900 flex items-center">
                <span className="mr-2">👷</span> Selected Workers
                <span className="ml-auto bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm">
                  {selectedWorkers.length}
                </span>
              </h3>
              {selectedWorkers.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No workers selected. Go to Workers tab to add.</p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {selectedWorkers.map(worker => (
                    <div key={worker.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{worker.image}</span>
                        <div>
                          <p className="font-semibold text-gray-900">{worker.name}</p>
                          <p className="text-sm text-gray-600">{worker.category}</p>
                          <p className="text-sm text-primary-600">₹{worker.price}/day</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">₹{worker.price * projectDuration}</p>
                        <button 
                          onClick={() => removeWorker(worker.id)}
                          className="text-red-500 hover:text-red-700 text-sm mt-1"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Selected Equipment */}
            <Card>
              <h3 className="text-xl font-bold mb-4 text-graphite-900 flex items-center">
                <span className="mr-2">🔧</span> Selected Equipment
                <span className="ml-auto bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  {selectedEquipment.length}
                </span>
              </h3>
              {selectedEquipment.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No equipment selected. Go to Equipment tab to add.</p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {selectedEquipment.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{item.image}</span>
                        <div>
                          <p className="font-semibold text-gray-900">{item.name}</p>
                          <p className="text-sm text-gray-600">{item.category}</p>
                          <p className="text-sm text-green-600">₹{item.price}/day</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-1">
                          <button 
                            onClick={() => updateEquipmentQuantity(item.id, item.quantity - 1)}
                            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            -
                          </button>
                          <span className="font-semibold">{item.quantity}</span>
                          <button 
                            onClick={() => updateEquipmentQuantity(item.id, item.quantity + 1)}
                            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            +
                          </button>
                        </div>
                        <p className="font-bold text-gray-900">₹{item.price * item.quantity * projectDuration}</p>
                        <button 
                          onClick={() => removeEquipment(item.id)}
                          className="text-red-500 hover:text-red-700 text-sm mt-1"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
            <Button variant="primary" onClick={saveProject}>
              💾 Save Project
            </Button>
            <Button variant="secondary" onClick={exportQuote}>
              📄 Export Quote
            </Button>
            <Button variant="outline" onClick={() => setActiveTab('planning')}>
              👷 Select Workers & Equipment
            </Button>
          </div>
        </div>
      )}

      {/* Planning Tab */}
      {activeTab === 'planning' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Workers Selection */}
          <div>
            <h3 className="text-xl font-bold mb-4">Select Workers</h3>
            <div className="grid grid-cols-1 gap-4 max-h-96 overflow-y-auto">
              {workersList.map(worker => {
                const isSelected = selectedWorkers.find(w => w.id === worker.id);
                return (
                  <Card 
                    key={worker.id}
                    className={`cursor-pointer transition-all ${isSelected ? 'ring-2 ring-primary-500 bg-primary-50' : ''}`}
                    onClick={() => toggleWorkerSelection(worker)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl">{worker.image}</span>
                        <div>
                          <p className="font-bold">{worker.name}</p>
                          <p className="text-sm text-gray-600">{worker.category}</p>
                          <p className="text-sm text-primary-600">₹{worker.price}/day</p>
                        </div>
                      </div>
                      {isSelected && <span className="bg-primary-500 text-white px-2 py-1 rounded text-sm">Selected</span>}
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Equipment Selection */}
          <div>
            <h3 className="text-xl font-bold mb-4">Select Equipment</h3>
            <div className="grid grid-cols-1 gap-4 max-h-96 overflow-y-auto">
              {equipmentList.map(item => {
                const isSelected = selectedEquipment.find(e => e.id === item.id);
                return (
                  <Card 
                    key={item.id}
                    className={`cursor-pointer transition-all ${isSelected ? 'ring-2 ring-green-500 bg-green-50' : ''}`}
                    onClick={() => toggleEquipmentSelection(item)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl">{item.image}</span>
                        <div>
                          <p className="font-bold">{item.name}</p>
                          <p className="text-sm text-gray-600">{item.category}</p>
                          <p className="text-sm text-green-600">₹{item.price}/day</p>
                        </div>
                      </div>
                      {isSelected && (
                        <div className="flex items-center space-x-2">
                          <span className="bg-green-500 text-white px-2 py-1 rounded text-sm">Selected</span>
                          <div className="flex items-center space-x-1">
                            <button 
                              onClick={(e) => { e.stopPropagation(); updateEquipmentQuantity(item.id, isSelected.quantity - 1); }}
                              className="px-2 bg-gray-200 rounded"
                            >-</button>
                            <span>{isSelected.quantity}</span>
                            <button 
                              onClick={(e) => { e.stopPropagation(); updateEquipmentQuantity(item.id, isSelected.quantity + 1); }}
                              className="px-2 bg-gray-200 rounded"
                            >+</button>
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Workers Tab */}
      {activeTab === 'workers' && (
        <div>
          <h3 className="text-xl font-bold mb-4">Worker Management</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {selectedWorkers.map(worker => {
              const ratings = workerRatings[worker.id] || {};
              const notes = workerNotes[worker.id] || [];
              const issues = workerIssues[worker.id] || [];
              const avgRating = getAverageRating(worker.id);
              
              return (
                <Card key={worker.id} className="space-y-4">
                  {/* Worker Header */}
                  <div className="flex items-start justify-between border-b pb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-4xl">{worker.image}</span>
                      <div>
                        <h4 className="font-bold text-lg">{worker.name}</h4>
                        <p className="text-sm text-gray-600">{worker.category}</p>
                        <div className="flex items-center space-x-1 mt-1">
                          <span className="text-yellow-500">⭐</span>
                          <span className="font-semibold">{avgRating}/5</span>
                          <span className="text-sm text-gray-500">({notes.length} notes, {issues.length} issues)</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => removeWorker(worker.id)}>
                      Remove
                    </Button>
                  </div>

                  {/* Multi-Dimensional Ratings */}
                  <div className="space-y-2">
                    <h5 className="font-semibold text-sm">Performance Ratings</h5>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { key: 'quality', label: 'Work Quality', icon: '⭐' },
                        { key: 'punctuality', label: 'Punctuality', icon: '⏰' },
                        { key: 'behavior', label: 'Behavior', icon: '🤝' },
                        { key: 'skill', label: 'Skill Level', icon: '🛠️' }
                      ].map(({ key, label, icon }) => (
                        <div key={key} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm">{icon} {label}</span>
                          <div className="flex space-x-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                onClick={() => rateWorker(worker.id, key, star)}
                                className={`text-lg ${star <= (ratings[key] || 0) ? 'text-yellow-500' : 'text-gray-300'}`}
                              >
                                ⭐
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Notes Section */}
                  <div className="space-y-2">
                    <h5 className="font-semibold text-sm">Notes & Updates</h5>
                    <div className="max-h-32 overflow-y-auto space-y-2">
                      {notes.slice(-3).map((note) => (
                        <div key={note.id} className="p-2 bg-blue-50 rounded text-sm">
                          <p>{note.text}</p>
                          <p className="text-xs text-gray-500 mt-1">{new Date(note.date).toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Add a note..."
                        className="flex-1 px-3 py-2 border rounded text-sm"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addNote(worker.id, e.target.value);
                            e.target.value = '';
                          }
                        }}
                      />
                      <Button 
                        variant="secondary" 
                        size="sm"
                        onClick={(e) => {
                          const input = e.target.previousSibling;
                          if (input && input.value) {
                            addNote(worker.id, input.value);
                            input.value = '';
                          }
                        }}
                      >
                        Add
                      </Button>
                    </div>
                  </div>

                  {/* Issue Reporting */}
                  <div className="space-y-2">
                    <h5 className="font-semibold text-sm">Report Issue</h5>
                    <div className="flex flex-wrap gap-2">
                      {['Delay', 'Bad Work', 'Misconduct', 'Absent'].map((type) => (
                        <button
                          key={type}
                          onClick={() => {
                            const desc = prompt(`Describe the ${type.toLowerCase()} issue:`);
                            if (desc) {
                              const deduction = type === 'Absent' ? worker.price : 
                                               type === 'Bad Work' ? worker.price * 0.5 : 0;
                              reportIssue(worker.id, type, desc, deduction);
                            }
                          }}
                          className="px-3 py-1 bg-red-50 text-red-600 rounded text-sm hover:bg-red-100"
                        >
                          ⚠️ {type}
                        </button>
                      ))}
                    </div>
                    {issues.length > 0 && (
                      <div className="mt-2 p-2 bg-red-50 rounded">
                        <p className="text-sm font-semibold text-red-600">Open Issues: {issues.length}</p>
                        <p className="text-xs text-red-500">Total Deductions: ₹{issues.reduce((sum, i) => sum + (i.deduction || 0), 0)}</p>
                      </div>
                    )}
                  </div>

                  {/* Proof of Work Images */}
                  <div className="space-y-2">
                    <h5 className="font-semibold text-sm">Proof of Work</h5>
                    <div className="flex space-x-4">
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Before Photos</label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(worker.id, 'before', e)}
                          className="text-sm"
                        />
                        <div className="flex space-x-1 mt-2 flex-wrap">
                          {(proofImages[worker.id]?.before || []).slice(0, 3).map((img, idx) => (
                            <img key={idx} src={img} alt="Before" className="w-12 h-12 object-cover rounded" />
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">After Photos</label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(worker.id, 'after', e)}
                          className="text-sm"
                        />
                        <div className="flex space-x-1 mt-2 flex-wrap">
                          {(proofImages[worker.id]?.after || []).slice(0, 3).map((img, idx) => (
                            <img key={idx} src={img} alt="After" className="w-12 h-12 object-cover rounded" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Equipment Tab */}
      {activeTab === 'equipment' && (
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-graphite-900 mb-2">Select Equipment</h2>
            <p className="text-gray-600">Choose equipment for your project. Default daily rate is shown with each item.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {equipmentList.map(item => {
              const isSelected = selectedEquipment.find(e => e.id === item.id);
              return (
                <Card 
                  key={item.id} 
                  className={`cursor-pointer transition-all ${
                    isSelected ? 'ring-2 ring-green-500 bg-green-50' : 'hover:shadow-lg'
                  }`}
                  onClick={() => toggleEquipmentSelection(item)}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-5xl">{item.image}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg text-gray-900">{item.name}</h3>
                        {isSelected && (
                          <span className="bg-green-500 text-white px-2 py-1 rounded text-sm">Selected</span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm">{item.category}</p>
                      <p className="text-gray-500 text-sm mt-1 line-clamp-2">{item.description}</p>
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <p className="text-sm text-gray-600">Daily Rate</p>
                        <p className="text-2xl font-bold text-green-600">₹{item.price}</p>
                        <p className="text-sm text-gray-500">
                          {projectDuration} days = ₹{item.price * projectDuration}
                        </p>
                      </div>
                      {isSelected && (
                        <div className="mt-3 flex items-center space-x-2">
                          <span className="text-sm text-gray-600">Quantity:</span>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              updateEquipmentQuantity(item.id, isSelected.quantity - 1);
                            }}
                            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            -
                          </button>
                          <span className="font-bold">{isSelected.quantity}</span>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              updateEquipmentQuantity(item.id, isSelected.quantity + 1);
                            }}
                            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Attendance Tab */}
      {activeTab === 'attendance' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">Attendance Tracking</h3>
            <input
              type="date"
              value={currentDate}
              onChange={(e) => setCurrentDate(e.target.value)}
              className="px-4 py-2 border rounded-lg"
            />
          </div>
          
          {['Plumber', 'Electrician', 'Carpenter', 'Cleaner', 'Painter'].map(category => {
            const categoryWorkers = selectedWorkers.filter(w => w.category === category);
            if (categoryWorkers.length === 0) return null;
            
            return (
              <Card key={category} className="mb-6">
                <h4 className="font-bold text-lg mb-4 flex items-center">
                  <span className="mr-2">🔧</span> {category}s
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categoryWorkers.map(worker => {
                    const todayAttendance = attendanceRecords[worker.id]?.[currentDate];
                    return (
                      <div key={worker.id} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3 mb-3">
                          <span className="text-3xl">{worker.image}</span>
                          <div>
                            <p className="font-bold">{worker.name}</p>
                            <p className="text-sm text-gray-600">₹{worker.price}/day</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-2">
                          {Object.entries(attendanceTypes).map(([type, config]) => (
                            <button
                              key={type}
                              onClick={() => markAttendance(worker.id, currentDate, type)}
                              className={`p-2 rounded text-center text-xs transition-all ${
                                todayAttendance === type
                                  ? config.color
                                  : 'bg-white hover:bg-gray-100'
                              }`}
                            >
                              <span className="text-lg block">{config.icon}</span>
                              <span>{config.label}</span>
                            </button>
                          ))}
                        </div>
                        
                        {todayAttendance && (
                          <p className="mt-2 text-center text-sm font-semibold">
                            Status: {attendanceTypes[todayAttendance].label}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Timeline Tab */}
      {activeTab === 'timeline' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">Daily Timeline</h3>
            <input
              type="date"
              value={currentDate}
              onChange={(e) => setCurrentDate(e.target.value)}
              className="px-4 py-2 border rounded-lg"
            />
          </div>
          
          <Card className="mb-6">
            <h4 className="font-bold mb-3">Add Event</h4>
            <div className="flex space-x-2 flex-wrap">
              <input type="time" id="eventTime" className="px-3 py-2 border rounded" />
              <input type="text" id="eventText" placeholder="What happened?" className="flex-1 px-3 py-2 border rounded min-w-[200px]" />
              <select id="eventCategory" className="px-3 py-2 border rounded">
                <option value="general">General</option>
                <option value="arrival">Arrival</option>
                <option value="work">Work Started</option>
                <option value="break">Break</option>
                <option value="completion">Completed</option>
              </select>
              <Button 
                variant="primary"
                onClick={() => {
                  const time = document.getElementById('eventTime').value;
                  const text = document.getElementById('eventText').value;
                  const category = document.getElementById('eventCategory').value;
                  if (time && text) {
                    addTimelineEvent(currentDate, time, text, category);
                    document.getElementById('eventText').value = '';
                  }
                }}
              >
                Add
              </Button>
            </div>
          </Card>
          
          <Card>
            <h4 className="font-bold mb-4">{currentDate} - Project Events</h4>
            <div className="space-y-4">
              {(timelineEvents[currentDate] || []).sort((a, b) => a.time.localeCompare(b.time)).map((event, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-20 text-right">
                    <span className="font-mono font-bold text-primary-600">{event.time}</span>
                  </div>
                  <div className="flex-shrink-0">
                    <div className={`w-4 h-4 rounded-full ${
                      event.category === 'arrival' ? 'bg-green-500' :
                      event.category === 'work' ? 'bg-blue-500' :
                      event.category === 'break' ? 'bg-yellow-500' :
                      event.category === 'completion' ? 'bg-purple-500' :
                      'bg-gray-500'
                    }`}></div>
                  </div>
                  <div className="flex-1 pb-4 border-l-2 border-gray-200 pl-4">
                    <span className="text-xs font-semibold text-gray-500 uppercase">{event.category}</span>
                    <p className="text-gray-800">{event.event}</p>
                  </div>
                </div>
              ))}
              {(timelineEvents[currentDate] || []).length === 0 && (
                <p className="text-gray-500 text-center py-8">No events recorded for this date</p>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* Reports Tab */}
      {activeTab === 'reports' && (
        <div>
          <h3 className="text-xl font-bold mb-4">Project Reports</h3>
          <Card className="mb-6">
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" onClick={exportQuote}>
                📄 Export Quote
              </Button>
              <Button variant="secondary" onClick={() => {
                const summary = generateReport();
                console.log('Project Summary:', summary);
                alert('Report generated! Check console for details.');
              }}>
                📊 Generate Summary
              </Button>
            </div>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="bg-blue-50">
              <p className="text-sm text-gray-600">Total Workers</p>
              <p className="text-2xl font-bold">{selectedWorkers?.length || 0}</p>
            </Card>
            <Card className="bg-green-50">
              <p className="text-sm text-gray-600">Days Tracked</p>
              <p className="text-2xl font-bold">{Object.keys(attendanceRecords || {}).length > 0 ? 'Active' : 'None'}</p>
            </Card>
            <Card className="bg-yellow-50">
              <p className="text-sm text-gray-600">Total Issues</p>
              <p className="text-2xl font-bold">{Object.values(workerIssues || {}).flat().length || 0}</p>
            </Card>
          </div>
          
          <Card>
            <h4 className="font-bold mb-4">Saved Projects ({savedProjects?.length || 0})</h4>
            <div className="space-y-4">
              {(savedProjects || []).slice(-5).reverse().map((project) => (
                <div key={project?.id || Date.now()} className="p-4 border rounded-lg flex items-center justify-between">
                  <div>
                    <p className="font-bold">{project?.employerInfo?.projectName || 'Unnamed Project'}</p>
                    <p className="text-sm text-gray-600">
                      {(project?.selectedWorkers?.length || 0)} workers, {(project?.selectedEquipment?.length || 0)} equipment
                    </p>
                    <p className="text-sm text-gray-500">
                      {project?.createdAt ? new Date(project.createdAt).toLocaleDateString() : 'Unknown date'}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" onClick={() => rehireWorkersFromProject(project)}>
                      🔁 Rehire
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => setActiveProject(project)}>
                      View
                    </Button>
                  </div>
                </div>
              ))}
              {(savedProjects || []).length === 0 && (
                <p className="text-gray-500 text-center py-4">No saved projects yet. Save a project to see it here.</p>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* Payments Tab */}
      {activeTab === 'payments' && (
        <div>
          <h3 className="text-xl font-bold mb-4">Payment Tracking</h3>
          <div className="grid grid-cols-1 gap-4">
            {selectedWorkers.map(worker => {
              const payment = payments[worker.id] || { total: 0, status: 'pending' };
              const attendance = attendanceRecords[worker.id] || {};
              const presentDays = Object.values(attendance).filter(a => a === 'present' || a === 'late').length;
              const halfDays = Object.values(attendance).filter(a => a === 'halfDay').length;
              const earned = (worker.price * presentDays) + (worker.price * 0.5 * halfDays);
              const issues = workerIssues[worker.id] || [];
              const deductions = issues.reduce((sum, i) => sum + (i.deduction || 0), 0);
              const payable = earned - deductions;
              
              return (
                <Card key={worker.id}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{worker.image}</span>
                      <div>
                        <p className="font-bold">{worker.name}</p>
                        <p className="text-sm text-gray-600">{worker.category}</p>
                        <p className="text-sm text-gray-500">{presentDays} days present, {halfDays} half-days</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Earned: ₹{earned}</p>
                      {deductions > 0 && <p className="text-sm text-red-600">Deductions: -₹{deductions}</p>}
                      <p className="text-xl font-bold text-green-600">Payable: ₹{payable}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <select 
                          value={payment.status}
                          onChange={(e) => updatePayment(worker.id, payable, e.target.value)}
                          className="text-sm border rounded px-2 py-1"
                        >
                          <option value="pending">Pending</option>
                          <option value="partial">Partial</option>
                          <option value="paid">Paid</option>
                        </select>
                        <Button variant="primary" size="sm" onClick={() => updatePayment(worker.id, payable, 'paid')}>
                          Mark Paid
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
          
          <Card className="mt-6 bg-green-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-bold">Total Payment Summary</p>
                <p className="text-sm text-gray-600">All workers combined</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-green-600">₹{calculateTotalPayable().toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total Payable Amount</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Rehire Modal */}
      {showRehireModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="max-w-lg w-full mx-4">
            <h3 className="text-xl font-bold mb-4">Rehire Workers</h3>
            <p className="text-gray-600 mb-4">These workers will be added to your current project:</p>
            <div className="space-y-2 max-h-64 overflow-y-auto mb-4">
              {rehireWorkers.map(worker => (
                <div key={worker.id} className="flex items-center space-x-3 p-2 bg-gray-50 rounded">
                  <span className="text-2xl">{worker.image}</span>
                  <div>
                    <p className="font-semibold">{worker.name}</p>
                    <p className="text-sm text-gray-600">{worker.category}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex space-x-4">
              <Button variant="outline" className="flex-1" onClick={() => setShowRehireModal(false)}>
                Cancel
              </Button>
              <Button variant="primary" className="flex-1" onClick={confirmRehire}>
                Confirm Rehire
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default EmployerDashboard;
