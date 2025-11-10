export type Language = 'ar' | 'en';

export const translations = {
  ar: {
    // Common
    logout: 'تسجيل الخروج',
    dashboard: 'لوحة التحكم',
    profile: 'الملف الشخصي',
    settings: 'الإعدادات',
    
    // Navigation
    schedule: 'الجدول الدراسي',
    assignments: 'الواجبات',
    exams: 'الامتحانات',
    notifications: 'الإشعارات',
    messages: 'الرسائل',
    attendance: 'الحضور والغياب',
    students: 'الطلاب',
    teachers: 'المعلمون',
    reports: 'التقارير',
    meetings: 'الاجتماعات',
    
    // Student Dashboard
    myClasses: 'فصولي الدراسية',
    myAssignments: 'واجباتي',
    myExams: 'امتحاناتي',
    upcomingClasses: 'الحصص القادمة',
    pendingAssignments: 'الواجبات المعلقة',
    
    // Teacher Dashboard
    addAssignment: 'إضافة واجب',
    addExam: 'إضافة امتحان',
    markAttendance: 'تسجيل الحضور',
    viewStudents: 'عرض الطلاب',
    
    // Admin Dashboard
    manageUsers: 'إدارة المستخدمين',
    manageClasses: 'إدارة الفصول',
    viewReports: 'عرض التقارير',
    
    // Director Dashboard
    scheduleeMeeting: 'جدولة اجتماع',
    viewAllReports: 'عرض جميع التقارير',
    systemSettings: 'إعدادات النظام',
    
    // Buttons
    save: 'حفظ',
    cancel: 'إلغاء',
    delete: 'حذف',
    edit: 'تعديل',
    submit: 'إرسال',
    back: 'رجوع',
    next: 'التالي',
    previous: 'السابق',
    
    // Messages
    loading: 'جاري التحميل...',
    error: 'حدث خطأ',
    success: 'تم بنجاح',
    noData: 'لا توجد بيانات',
  },
  en: {
    // Common
    logout: 'Logout',
    dashboard: 'Dashboard',
    profile: 'Profile',
    settings: 'Settings',
    
    // Navigation
    schedule: 'Schedule',
    assignments: 'Assignments',
    exams: 'Exams',
    notifications: 'Notifications',
    messages: 'Messages',
    attendance: 'Attendance',
    students: 'Students',
    teachers: 'Teachers',
    reports: 'Reports',
    meetings: 'Meetings',
    
    // Student Dashboard
    myClasses: 'My Classes',
    myAssignments: 'My Assignments',
    myExams: 'My Exams',
    upcomingClasses: 'Upcoming Classes',
    pendingAssignments: 'Pending Assignments',
    
    // Teacher Dashboard
    addAssignment: 'Add Assignment',
    addExam: 'Add Exam',
    markAttendance: 'Mark Attendance',
    viewStudents: 'View Students',
    
    // Admin Dashboard
    manageUsers: 'Manage Users',
    manageClasses: 'Manage Classes',
    viewReports: 'View Reports',
    
    // Director Dashboard
    scheduleeMeeting: 'Schedule Meeting',
    viewAllReports: 'View All Reports',
    systemSettings: 'System Settings',
    
    // Buttons
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    submit: 'Submit',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    
    // Messages
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    noData: 'No data available',
  },
};

export function getTranslation(language: Language, key: keyof typeof translations.ar): string {
  return translations[language][key as keyof typeof translations[Language]] || key;
}
