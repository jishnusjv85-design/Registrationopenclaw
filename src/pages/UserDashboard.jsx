/**
 * User Dashboard - Displays user information and benefits
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Card from '../components/Card';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [isMalayalam, setIsMalayalam] = useState(false);

  // Translation content
  const translations = {
    en: {
      welcome: "Welcome to Your Dashboard",
      benefits: "All WorkHive employees are get benefits of ESI, and health insurance and PF",
      personalInfo: "Personal Information",
      registrationNumber: "Registration Number",
      name: "Name",
      age: "Age",
      email: "Email",
      contact: "Contact Number",
      occupation: "Occupation",
      specialization: "Specialization",
      rating: "Self Rating",
      expectedSalary: "Expected Salary",
      minimumExpectation: "Minimum Expectation",
      employmentType: "Employment Type",
      permanent: "Permanent Employee",
      partTime: "Part-time",
      partTimeHours: "Part-time Hours",
      logout: "Logout",
      editProfile: "Edit Profile",
      translate: "English / മലയാളം",
      translateToEnglish: "English / മലയാളം"
    },
    ml: {
      welcome: "നിങ്ങളുടെ ഡാഷ്ബോർഡിലേക്ക് സ്വാഗതം",
      benefits: "എല്ലാ ബുക്ക് ബീ ജീവനക്കാർക്കും ESI, ആരോഗ്യ ഇൻഷുറൻസ്, PF എന്നിവയുടെ ആനുകൂല്യങ്ങൾ ലഭിക്കുന്നു",
      personalInfo: "വ്യക്തിഗത വിവരങ്ങൾ",
      registrationNumber: "രജിസ്ട്രേഷൻ നമ്പർ",
      name: "പേര്",
      age: "പ്രായം",
      email: "ഇമെയിൽ",
      contact: "ബന്ധപ്പെടാനുള്ള നമ്പർ",
      occupation: "തൊഴിൽ",
      specialization: "വൈദഗ്ദ്ധ്യം",
      rating: "സ്വയം റേറ്റിംഗ്",
      expectedSalary: "പ്രതീക്ഷിക്കുന്ന ശമ്പളം",
      minimumExpectation: "കുറഞ്ഞ പ്രതീക്ഷ",
      employmentType: "തൊഴിൽ തരം",
      permanent: "സ്ഥിരം ജീവനക്കാരൻ",
      partTime: "പാർട്ട് ടൈം",
      partTimeHours: "പാർട്ട് ടൈം സമയം",
      logout: "ലോഗൗട്ട്",
      editProfile: "പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക",
      translate: "English / മലയാളം",
      translateToEnglish: "English / മലയാളം"
    }
  };

  const t = translations[isMalayalam ? 'ml' : 'en'];

  useEffect(() => {
    // Load user data from localStorage
    const registrations = JSON.parse(localStorage.getItem('userRegistrations') || '[]');
    // Match by username, email, or contact number
    const currentUser = registrations.find(reg => 
      reg.username === user?.username || 
      reg.email === user?.email || 
      reg.contactNumber === user?.contactNumber
    );
    
    if (currentUser) {
      setUserData(currentUser);
      setLoading(false);
    } else if (user?.role === 'user') {
      // If no registration found but user is authenticated, use auth user data
      setUserData({
        name: user.name || user.username,
        email: user.email,
        username: user.username,
        registrationNumber: user.registrationNumber || 'N/A',
        ...user
      });
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-gray-50">
        <Card className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </Card>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-gray-50">
        <Card className="text-center p-8">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">User Data Not Found</h2>
          <p className="text-gray-600 mb-6">We couldn't find your registration details.</p>
          <div className="flex gap-4 justify-center">
            <Button
              variant="primary"
              onClick={() => navigate('/register')}
            >
              Register Now
            </Button>
            <Button
              variant="outline"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleEditProfile = () => {
    navigate('/edit-profile');
  };

  const toggleLanguage = () => {
    setIsMalayalam(!isMalayalam);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-gray-50">
        <Card className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </Card>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-gray-50">
        <Card className="text-center p-8">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">User Data Not Found</h2>
          <p className="text-gray-600 mb-6">We couldn't find your registration details.</p>
          <div className="flex gap-4 justify-center">
            <Button
              variant="primary"
              onClick={() => navigate('/register')}
            >
              Register Now
            </Button>
            <Button
              variant="outline"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-4">
            <img 
              src="/logo-icon-only.svg" 
              alt="WorkHive Logo" 
              className="h-12 w-auto"
            />
            <div>
              <h1 className="text-3xl font-bold text-graphite">{t.welcome}</h1>
              <p className="text-gray-600">{userData.name}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={toggleLanguage}
              className="text-sm bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-primary-400 hover:border-primary-600 px-4 py-2 font-semibold shadow-md"
            >
              🌐 {isMalayalam ? 'English / മലയാളം' : 'English / മലയാളം'}
            </Button>
            <Button
              variant="secondary"
              onClick={handleEditProfile}
            >
              {t.editProfile}
            </Button>
            <Button
              variant="outline"
              onClick={handleLogout}
            >
              {t.logout}
            </Button>
          </div>
        </div>

        {/* Benefits Banner - Catchy Display */}
        <Card className="mb-8 bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-xl">
          <div className="text-center py-12">
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              {t.benefits}
            </h2>
            <div className="flex justify-center space-x-12 mt-8">
              <div className="text-center">
                <div className="text-5xl mb-3">🏥</div>
                <p className="font-semibold text-lg">ESI</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-3">🛡️</div>
                <p className="font-semibold text-lg">Health Insurance</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-3">💰</div>
                <p className="font-semibold text-lg">PF</p>
              </div>
            </div>
          </div>
        </Card>

        {/* User Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Personal Information Card */}
          <Card>
            <h3 className="text-xl font-bold mb-6 text-graphite-900">{t.personalInfo}</h3>
            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600 font-medium">{t.registrationNumber}</span>
                <span className="font-semibold text-primary-600">{userData.registrationNumber}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600 font-medium">{t.name}</span>
                <span className="font-semibold">{userData.name}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600 font-medium">{t.age}</span>
                <span className="font-semibold">{userData.age} years</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600 font-medium">{t.email}</span>
                <span className="font-semibold">{userData.email}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600 font-medium">{t.contact}</span>
                <span className="font-semibold">{userData.contactNumber}</span>
              </div>
              {userData.alternateNumber && (
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-600 font-medium">Alternate Contact</span>
                  <span className="font-semibold">{userData.alternateNumber}</span>
                </div>
              )}
            </div>
          </Card>

          {/* Professional Information Card */}
          <Card>
            <h3 className="text-xl font-bold mb-6 text-graphite-900">Professional Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600 font-medium">{t.occupation}</span>
                <span className="font-semibold">{userData.occupation}</span>
              </div>
              <div className="py-3 border-b border-gray-200">
                <span className="text-gray-600 font-medium block mb-2">{t.specialization}</span>
                <p className="text-sm text-gray-700">{userData.specialization}</p>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600 font-medium">{t.rating}</span>
                <div className="flex items-center">
                  <span className="font-semibold mr-2">{userData.selfRating}/10</span>
                  <div className="flex">
                    {[...Array(10)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-lg ${i < userData.selfRating ? 'text-yellow-400' : 'text-gray-300'}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600 font-medium">{t.expectedSalary}</span>
                <span className="font-semibold">₹{userData.expectedSalary}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600 font-medium">{t.minimumExpectation}</span>
                <span className="font-semibold">₹{userData.minimumExpectation}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Employment Type Card */}
        <Card className="mt-8">
          <h3 className="text-xl font-bold mb-6 text-graphite-900">{t.employmentType}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-4 rounded-lg border-2 ${userData.permanentEmployee ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
              <div className="flex items-center">
                <div className={`w-6 h-6 rounded-full mr-3 ${userData.permanentEmployee ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <span className="font-semibold">{t.permanent}</span>
              </div>
            </div>
            <div className={`p-4 rounded-lg border-2 ${userData.partTimeJob ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
              <div className="flex items-center">
                <div className={`w-6 h-6 rounded-full mr-3 ${userData.partTimeJob ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <span className="font-semibold">{t.partTime}</span>
              </div>
              {userData.partTimeJob && userData.partTimeHours && (
                <p className="text-sm text-gray-600 mt-2 ml-9">{t.partTimeHours}: {userData.partTimeHours}</p>
              )}
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="mt-8">
          <h3 className="text-xl font-bold mb-6 text-graphite-900">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="primary"
              onClick={() => navigate('/booking')}
              className="w-full"
            >
              📅 Book Services
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/equipment')}
              className="w-full"
            >
              🔧 Rent Equipment
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/contact')}
              className="w-full"
            >
              📞 Contact Support
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default UserDashboard;
