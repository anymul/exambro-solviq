import { Link } from 'react-router-dom';
import {
    UserPlus, Users, CalendarCheck, Wallet, GraduationCap, CalendarClock, Megaphone, FileText,
    BarChart3, Globe, ShieldCheck, History, Laptop
} from 'lucide-react';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildBreadcrumbSchema, buildFaqSchema, buildCoachOneSchoolsSchema } from '../componenets/Schema';
import { SectionHead, CtaBand } from '../componenets/coachone/ui';
import {
    Sheet, SheetPair, Chapter, PhoneHand, ChapterNav, SchoolHero, LedgerRows, SchoolSteps, FaqList, RuledPoints
} from '../componenets/coachone/schoolUi';
import useScrollReveal from '../componenets/coachone/useScrollReveal';
import useLenis from '../componenets/coachone/useLenis';
import { ADDONS, ANNUAL_DISCOUNT, BASE_RATE, MIN_MONTHLY_BILL, PILOT_DAYS, PILOT_STUDENTS, TIERS, rupees } from '../data/schoolPricing';

import dashboardImg from '../assets/schools/school-dashboard.webp';
import briefImg from '../assets/schools/school-morning-brief.webp';
import shortageImg from '../assets/schools/school-attendance-shortage.webp';
import leaveImg from '../assets/schools/school-leave.webp';
import feesImg from '../assets/schools/school-fees-overview.webp';
import duesImg from '../assets/schools/school-fees-dues.webp';
import timetableImg from '../assets/schools/school-timetable.webp';
import coverImg from '../assets/schools/school-cover.webp';
import examsImg from '../assets/schools/school-exams.webp';
import admissionsImg from '../assets/schools/school-admissions.webp';
import studentsImg from '../assets/schools/school-students.webp';
import certificatesImg from '../assets/schools/school-certificates.webp';
import insightsImg from '../assets/schools/school-insights-weekly.webp';
import parentHomeImg from '../assets/schools/parent-home.webp';
import parentHomeworkImg from '../assets/schools/parent-homework.webp';
import parentAttendanceImg from '../assets/schools/parent-attendance.webp';
import parentNotificationsImg from '../assets/schools/parent-notifications.webp';
import teacherTodayImg from '../assets/schools/teacher-today.webp';
import teacherRegisterImg from '../assets/schools/teacher-register.webp';
import teacherHomeworkImg from '../assets/schools/teacher-homework.webp';
import teacherMarksImg from '../assets/schools/teacher-marks.webp';

// "CoachOne for Schools" (/coachone/schools): the school edition of CoachOne. Every claim below comes from what the school product does today
// (admissions, attendance, fees, timetable, exams, communication, documents, insights, website, parent app, teacher app). Every screenshot is the
// live product with made-up data from a demo school. Prices come from src/data/schoolPricing.js and are explained on /coachone/schools/pricing.

const DEMO = '/book-demo?for=school';
const IMG = { width: 2000, height: 1250 };
const PHONE = { width: 780, height: 1688 };

const MODULES = [
    { icon: UserPlus, title: 'Admissions', text: 'An online admission form for your school website, and a pipeline for every application: New, Under review, Waiting list, Admitted, Rejected. Parents can check their status and print a slip.' },
    { icon: Users, title: 'Students, parents and staff', text: 'Roll numbers, sections, guardians and admission numbers in one register. Import from a spreadsheet, promote a class to the next year, and keep transfers and leavers on record.' },
    { icon: CalendarCheck, title: 'Attendance and leave', text: 'Class teachers mark a register in under a minute: everyone starts present, tap only the exceptions. Parents apply for leave in the app, and approved leave becomes an excused absence.' },
    { icon: Wallet, title: 'Fees, receipts and dues', text: 'Fee plans, concessions, receipts, a dues list and collection reports. Record cash, UPI or cheque at the office, take online payments through your gateway, and export to Tally.' },
    { icon: GraduationCap, title: 'Exams and report cards', text: 'Terms, exams and subject papers. Teachers enter marks on their phone, the principal or Controller of Examinations approves, and parents see the report card in the app.' },
    { icon: CalendarClock, title: 'Timetable and substitutions', text: 'Bell schedules and a weekly timetable for every section. When a teacher is away, the cover finder suggests who is free and fair to ask.' },
    { icon: Megaphone, title: 'Circulars, homework and messages', text: 'Circulars with read confirmation, homework with who handed it in, diary notes, parent-teacher meeting booking, consent forms, a photo gallery and parent messages to the class teacher.' },
    { icon: FileText, title: 'Certificates and registers', text: 'Transfer, bonafide and character certificates with serial numbers, ID cards, and the registers a school office keeps, with wording you can edit.' },
    { icon: BarChart3, title: 'Reports and early warning', text: 'A weekly report for every section, a list of students who need a look with the reasons behind each flag, and classes and teachers side by side.' },
    { icon: Globe, title: 'School website', text: 'A public website with your about page, academics, gallery, disclosures and admission enquiry form, SEO fields and your own domain.' },
];

const PARENT_POINTS = [
    ['Installs like any app', 'Parents open a link, sign in with the mobile number registered at the school, and add it to the home screen. No Play Store or App Store step.'],
    ['Your school’s name and logo', 'After sign-in the app carries your school’s name, colours and icon, not ours.'],
    ['Attendance, homework and fees', 'A calendar of present, absent and leave days, homework with due dates and what was handed in, and fee dues with receipts.'],
    ['Alerts that arrive', 'Push alerts for new homework, circulars, marks and messages, and a notification centre inside the app.'],
    ['Leave, meetings and messages', 'Apply for leave, book a parent-teacher meeting, confirm a circular, and write to the class teacher.'],
    ['More than one child', 'Brothers and sisters, even at different schools, sit under one sign-in.'],
];

const TEACHER_POINTS = [
    ['Today at a glance', 'Your lessons, the class you cover today, registers to take and what is waiting for you.'],
    ['A register in a minute', 'Everyone starts present. Tap only the exceptions, then save.'],
    ['Homework in two taps', 'Set homework for a section and mark who handed it in, with a one-tap “everyone handed in”.'],
    ['Marks on the phone', 'Enter marks subject by subject and send them for approval. A returned sheet shows the principal’s note.'],
    ['Cover and leave', 'See a cover you have been given, apply for your own leave, and approve students’ leave if you are a class teacher.'],
    ['Alerts on your phone', 'A parent wrote, marks were sent back, a register is still not taken.'],
];

const ROLES = [
    ['Owner', 'Sees the whole school, switches modules on and off and sets the school up.'],
    ['Principal', 'The morning brief, approvals, fees, reports and every section of the school.'],
    ['Teacher and class teacher', 'Their own sections: registers, homework, marks and the parents of their class.'],
    ['Accountant', 'Fee plans, collection, concessions, dues, reconciliation and fee reports.'],
    ['Front desk', 'Admissions, enquiries, student records and certificates.'],
    ['Controller of Examinations', 'Exam set-up, marks approval, grade scales and report cards.'],
];

const STEPS = [
    ['See it on a demo school', 'In 20 minutes we show the morning brief, a register, a fee collection and the parent and teacher apps, using a made-up school.'],
    ['Set up your year', 'Academic year, classes, sections, subjects, bell schedule and fee plans. Switch on only the modules you want to start with.'],
    ['Bring your students in', 'Import students and parents from your spreadsheet, or add them through admissions. Invite staff with a role each.'],
    ['Open the apps to parents and teachers', 'Parents sign in with their registered mobile number and a code on WhatsApp. Teachers sign in with their own login. Both install to the home screen.'],
];

const FAQS = [
    ['What is CoachOne for Schools?', 'CoachOne for Schools is school management software (a school ERP) from Enevor Labs. It runs admissions, student records, attendance and leave, fees, timetable and substitutions, exams and report cards, circulars and homework, certificates and a school website from one system, with a parent app and a teacher app on every phone.'],
    ['What does school management software include?', 'In CoachOne for Schools: admissions, students, parents and staff, attendance and leave, fees and receipts, exams and report cards, timetable and substitutions, circulars, homework and parent messages, certificates and registers, weekly reports with early-warning flags, board-exam mock tests for Classes 10 and 12, and a school website. A school can switch on the modules it wants to start with.'],
    ['Is there a parent app and a teacher app?', 'Yes. Both are web apps that install to the phone’s home screen, so there is no store download. Parents sign in with the mobile number registered at the school and see attendance, homework, fees, circulars, report cards and messages. Teachers take registers, set homework and enter marks. After sign-in each app shows your school’s own name and logo.'],
    ['Can parents pay school fees online?', 'Yes, once your school connects its online payment gateway. Parents see dues and receipts in the app. The school office can also record cash, UPI and cheque payments, print receipts, track dues and export to Tally.'],
    ['Does it send WhatsApp messages and alerts?', 'Parents’ sign-in codes come on WhatsApp. Absence alerts, fee reminders and attendance shortage notices can go out on WhatsApp where your school has switched WhatsApp on, and every app also sends push alerts to the phone.'],
    ['Does it work for CBSE, ICSE and state board schools?', 'Your school sets its own terms, subjects, grade scales and report card layout, so you can follow the board you teach. The attendance limit is yours to set (75% by default). CoachOne helps you track and document it; it does not replace your board’s own rules.'],
    ['Can we move our existing student data in?', 'Yes. Import students and parents from a spreadsheet, then check them on screen before they go on the roll. Promoting a class to the next academic year is one step.'],
    ['Who can see what?', 'Each person signs in with a role: owner, principal, teacher, accountant, front desk or Controller of Examinations. People see only what their role allows, a class teacher sees their own sections, and an audit log records who changed what.'],
    ['How much does CoachOne for Schools cost?', `The base price is ${rupees(BASE_RATE)} per student per month before GST, or ${rupees(BASE_RATE * (1 - ANNUAL_DISCOUNT))} if you pay for the year upfront. Certificates, online fee collection, weekly reports and board prep are added per student, only if you want them. The minimum bill is ${rupees(MIN_MONTHLY_BILL)} a month. See the pricing page to build your own plan, or ask for a free ${PILOT_DAYS}-day pilot.`],
    ['Is it available for schools in Bihar and the rest of India?', 'Yes. CoachOne is built by Enevor Labs in Siwan, Bihar, for private schools anywhere in India, from small schools with one section per class to schools with many sections.'],
    ['Can we start small?', 'Yes. You can begin with attendance and fees and add exams, the parent app and the rest later. Tell us what you want to try first when you book the demo.'],
];

const NAV = [
    ['morning-brief', 'Morning brief'], ['attendance', 'Attendance'], ['timetable', 'Timetable'], ['fees', 'Fees'],
    ['exams', 'Exams'], ['admissions', 'Admissions'], ['parents', 'Parent app'], ['teachers', 'Teacher app'], ['pricing', 'Pricing'], ['faq', 'Questions']
];

export default function CoachOneSchools() {
    useScrollReveal();
    useLenis();
    return (
        <div className="min-h-screen bg-white font-body selection:bg-[#01696f] selection:text-white">
            <SEO
                title="School Management Software India | CoachOne for Schools"
                description="School ERP with admissions, attendance, fees, timetable, report cards, a parent app and a teacher app. See it live on a demo school. Book a free demo."
                keywords="school management software, school ERP software India, school fee management software, school attendance app, parent app for schools, teacher app, school timetable software, report card software, school admission management software, student information system India, school management system with parent app, CBSE school software, school ERP Bihar, CoachOne for Schools"
                canonicalUrl="https://enevorlabs.com/coachone/schools"
                schema={[
                    buildCoachOneSchoolsSchema(),
                    buildFaqSchema(FAQS),
                    buildBreadcrumbSchema([
                        { name: 'Home', url: '/' },
                        { name: 'CoachOne', url: '/coachone' },
                        { name: 'CoachOne for Schools', url: '/coachone/schools' }
                    ])
                ]}
            />
            <Navbar />
            <main className="coachone">
                <SchoolHero
                    eyebrow="CoachOne for Schools"
                    title="School management software that runs the whole school."
                    sub="Admissions, attendance, fees, timetable, exams and report cards in one system, with a parent app and a teacher app that install on every phone."
                    location="schools_hero"
                    demoTo={DEMO}
                    caption="Every screen on this page is the live product, shown with made-up data from a demo school."
                    visual={
                        <Sheet
                            src={dashboardImg}
                            alt="CoachOne school dashboard showing today's to-do list: sections that have not marked attendance, periods with no teacher, mark sheets waiting for approval, admission applications and students below 75% attendance"
                            {...IMG}
                            priority
                            marks={[
                                { x: 62.6, y: 28.6, w: 21, h: 5.8, note: 'below 75%? it is on the list', nx: 47, ny: 8, nw: 34 }
                            ]}
                        />
                    }
                />

                <ChapterNav items={NAV} />

                {/* What is in it */}
                <section id="features" className="bg-[#f3f6f4] py-20 lg:py-28 scroll-mt-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
                        <div className="lg:col-span-4">
                            <div className="lg:sticky lg:top-24">
                                <SectionHead title="Everything a school office does, in one system">
                                    One login for the owner, principal, teachers, accountant and front desk, and an app for every family. Start with the modules you need and switch on the rest when you are ready.
                                </SectionHead>
                            </div>
                        </div>
                        <div className="lg:col-span-8">
                            <LedgerRows items={MODULES} />
                            <p className="mt-8 text-sm text-gray-600 max-w-2xl leading-relaxed">
                                Also included: mock tests for Class 10 and 12 with AI marking of handwritten answers, a parent app, a teacher app, roles and permissions, and an audit log of every change.
                            </p>
                        </div>
                    </div>
                </section>

                {/* The principal's morning: the one dark chapter */}
                <section id="morning-brief" className="co-sheet text-white py-20 lg:py-28 scroll-mt-16 overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-end">
                            <h2 className="lg:col-span-7 font-display text-3xl md:text-5xl leading-[1.05] text-balance">Start every morning with one screen: the morning brief</h2>
                            <p className="lg:col-span-5 text-lg text-teal-50/90 leading-relaxed">
                                The principal opens one page and sees what needs a decision. One tap approves the suggested covers, and the teacher sees the change in their app. A quiet day shows nothing but a line saying so.
                            </p>
                        </div>
                        <div className="mt-14 lg:mx-auto lg:max-w-5xl">
                            <Sheet
                                src={briefImg}
                                alt="CoachOne morning brief for a school principal: two periods with no cover and suggested substitutes, a student absent three days in a row, marks sheets late and fees collected yesterday"
                                {...IMG}
                                marks={[{ x: 52.6, y: 58.4, w: 7.4, h: 6.4, note: 'one tap, and the teacher is told', nx: 61, ny: 55, nw: 26 }]}
                            />
                        </div>
                        <RuledPoints light cols={2} points={[
                            ['Periods with no cover', 'Which lessons have no teacher today, with a suggested substitute and the reason: teaches this class, lightest week.'],
                            ['Students absent several days in a row', 'The child who has not been in for three days, before a parent has to call.'],
                            ['Marks that are late', 'Which teachers still have sheets to enter, and which are waiting for your approval.'],
                            ['Yesterday’s fees', 'What was collected yesterday, in one number.']
                        ]} />
                    </div>
                </section>

                <Chapter
                    id="attendance"
                    bg="bg-white"
                    title="School attendance app: registers, leave and the shortage list"
                    lede="Attendance is the first thing a school collects and the first thing parents ask about. CoachOne keeps the daily register, the leave notes and the shortage list in one place, so the three always agree."
                    points={[
                        ['A register in a minute', 'Everyone starts present. The teacher taps only the exceptions.'],
                        ['Leave that updates the register', 'Parents apply in the app, the office approves, and those days count as excused absences.'],
                        ['Below your limit', 'Students under your attendance limit (75% by default), with leave left out of the count.'],
                        ['Board eligibility and letters', 'Track who is at risk of falling short and prepare shortage letters, with the limit you set.']
                    ]}
                    visual={
                        <SheetPair
                            first={{
                                src: shortageImg, ...IMG,
                                alt: 'CoachOne low attendance list for a school: students below the attendance limit with present and absent days, percentage and parent contact',
                                marks: [{ x: 57.4, y: 30.4, w: 18.2, h: 7.6, note: 'notice to parents, one click', nx: 62, ny: 40, nw: 30 }]
                            }}
                            second={{
                                src: leaveImg, ...IMG,
                                alt: 'CoachOne leave requests for a school with approve, reject and cancel actions'
                            }}
                        />
                    }
                />

                <Chapter
                    id="timetable"
                    bg="bg-[#f3f6f4]"
                    flip
                    wide
                    title="School timetable and substitution software that finds the cover"
                    lede="Nothing disturbs a school day like a teacher who has not come in and a class with nobody in front of it. CoachOne shows the gap the moment it opens and suggests who can fill it."
                    points={[
                        ['A timetable for every section', 'Bell schedules, periods and recess, with the teacher and subject for each lesson.'],
                        ['A teacher is away', 'Mark the absence and see exactly which lessons are left uncovered.'],
                        ['Fair cover suggestions', 'The cover finder suggests who is free, who teaches the class and who has the lightest week.'],
                        ['Cover load', 'See how many covers each teacher has taken, so the same few are not always asked.']
                    ]}
                    visual={
                        <SheetPair
                            flip
                            first={{
                                src: timetableImg, ...IMG,
                                alt: 'CoachOne weekly school timetable for a section with periods, subjects and teachers, and a flag on a lesson whose teacher is away'
                            }}
                            second={{
                                src: coverImg, ...IMG,
                                alt: 'CoachOne absences and covers screen listing a teacher away and the lessons that need cover with a Find cover button',
                                marks: [{ x: 68.4, y: 65.2, w: 30.2, h: 8, note: 'nobody yet? ask the finder', nx: 66, ny: 77, nw: 30 }]
                            }}
                        />
                    }
                />

                <Chapter
                    id="fees"
                    bg="bg-white"
                    title="School fee management software that shows who owes what"
                    lede="A school collects fees in instalments, with concessions, siblings and late fees. CoachOne keeps each instalment, receipt and concession in the same ledger, so the accountant and the principal are looking at the same numbers."
                    points={[
                        ['Collection at a glance', 'Collected today, the month so far, total overdue and what is waiting for approval.'],
                        ['Every way of paying', 'Record cash, UPI and cheque at the office, or take online payments from the parent app through your gateway.'],
                        ['Dues, biggest first', 'Overdue amounts by class and section, with days late and a Collect button on each row.'],
                        ['Receipts, concessions and Tally', 'Numbered receipts, concessions with approval, a ledger and an export for your accountant.']
                    ]}
                    visual={
                        <SheetPair
                            first={{
                                src: feesImg, ...IMG,
                                alt: 'CoachOne school fees overview: collected today, monthly collection, total overdue, collection by payment mode and latest receipts'
                            }}
                            second={{
                                src: duesImg, ...IMG,
                                alt: 'CoachOne school fee dues list: overdue amount by student with class, parent, days late and a collect button',
                                marks: [{ x: 20.2, y: 29.4, w: 12, h: 6.4, note: '14 students owe, biggest first', nx: 63, ny: 43, nw: 30 }]
                            }}
                        />
                    }
                />

                <Chapter
                    id="exams"
                    bg="bg-[#f3f6f4]"
                    flip
                    title="Exams and report card software with approval built in"
                    lede="Marks go from the teacher to a reviewer and only then to the parent. Every sheet shows where it stands, so nothing is published half-entered and nothing sits in a drawer."
                    points={[
                        ['Exams by class and term', 'Subjects, maximum marks, dates and syllabus for each paper.'],
                        ['Marks entered by the teacher', 'On a phone, subject by subject, with a status for every sheet: not started, waiting for approval, approved.'],
                        ['Approved before it is published', 'The principal or Controller of Examinations reviews and approves, or sends a sheet back with a note.'],
                        ['Report cards parents can open', 'Your grade scale, your layout, printed or in the parent app.']
                    ]}
                    visual={
                        <Sheet
                            src={examsImg}
                            alt="CoachOne exam screen for a school: subjects with maximum marks and dates, and each section's marks sheet with status such as waiting for approval and not started"
                            {...IMG}
                            marks={[{ x: 54, y: 69.4, w: 35, h: 5.6, note: 'waits here for a reviewer', nx: 57, ny: 59.5, nw: 30 }]}
                        />
                    }
                />

                <Chapter
                    id="admissions"
                    bg="bg-white"
                    title="School admission management and student records"
                    lede="From the first walk-in enquiry to the child’s roll number, the application stays in one record. Nobody re-types a name from a paper form."
                    points={[
                        ['Every enquiry in a pipeline', 'New, under review, waiting list, admitted, rejected and withdrawn, each with an application number.'],
                        ['An online admission form', 'On your school website. Parents can check their application status and print a slip.'],
                        ['One register of students and parents', 'Roll number, section, admission number and the parent’s details, with search and filters.'],
                        ['Year-end without the chaos', 'Promote a class to the next year in one step, and keep promoted, transferred and left students on record.']
                    ]}
                    visual={
                        <SheetPair
                            first={{
                                src: admissionsImg, ...IMG,
                                alt: 'CoachOne school admissions pipeline with new, under review, waiting list, admitted, rejected and withdrawn tabs and application numbers'
                            }}
                            second={{
                                src: studentsImg, ...IMG,
                                alt: 'CoachOne student register for a school showing roll number, admission number, class and section, parent and status'
                            }}
                        />
                    }
                />

                <Chapter
                    id="documents"
                    bg="bg-[#f3f6f4]"
                    flip
                    wide
                    title="Certificates, ID cards and registers without the typing"
                    lede="The certificate a parent asks for on a Friday afternoon takes a minute, and the school can always see which one was issued, to whom and when."
                    points={[
                        ['Transfer, bonafide and character certificates', 'Issued from the student’s record, with a serial number that never repeats.'],
                        ['Your wording', 'Edit the text of each certificate once, and every one that follows uses it.'],
                        ['ID cards and registers', 'Print ID cards and keep the registers a school office is asked for.']
                    ]}
                    visual={
                        <Sheet
                            src={certificatesImg}
                            alt="CoachOne certificates and registers screen listing bonafide and character certificates with serial numbers, student and issue date"
                            {...IMG}
                        />
                    }
                />

                <Chapter
                    id="insights"
                    bg="bg-white"
                    title="Weekly reports and early warning, with the reasons"
                    lede="A flag is a reason to look, not a verdict. It tells a class teacher where to start a conversation, and parents never see it."
                    points={[
                        ['A weekly report for every section', 'Attendance, tests and homework for each student, and whether it is getting better or worse.'],
                        ['Students who need a look', 'Flags worked out each night from registers, approved marks and homework, each with the reason. Approved leave never counts against a child.'],
                        ['Classes and teachers side by side', 'Attendance and homework handed in for every section, with how much each figure rests on.']
                    ]}
                    visual={
                        <Sheet
                            src={insightsImg}
                            alt="CoachOne weekly report for a school section showing each student's attendance, tests and homework handed in, with overdue and not finished flags"
                            {...IMG}
                        />
                    }
                />

                {/* Parent app */}
                <section id="parents" className="co-sheet text-white py-20 lg:py-28 scroll-mt-16 overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <SectionHead title="A school parent app for every family" light>
                            Parents see their child’s day without calling the office. It installs from a link, wears your school’s name and logo, and works on any phone.
                        </SectionHead>
                        <PhoneHand phone={PHONE} light items={[
                            { src: parentHomeImg, alt: 'CoachOne parent app home screen showing today’s attendance, homework set today and fees due for a child', caption: 'Home: attendance, homework and fees' },
                            { src: parentAttendanceImg, alt: 'CoachOne parent app attendance screen with a monthly calendar of present, absent and leave days', caption: 'Attendance by month' },
                            { src: parentHomeworkImg, alt: 'CoachOne parent app homework screen with pending, done and overdue tabs and due dates', caption: 'Homework and due dates' },
                            { src: parentNotificationsImg, alt: 'CoachOne parent app notification centre with homework alerts and a circular that needs confirmation', caption: 'Alerts and circulars' },
                        ]} />
                        <RuledPoints light cols={2} points={PARENT_POINTS} />
                    </div>
                </section>

                {/* Teacher app */}
                <section id="teachers" className="bg-[#f3f6f4] py-20 lg:py-28 scroll-mt-16 overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHead title="A teacher app that takes the register in a minute">
                            Teachers do their daily work on the phone they already carry: the register, homework and marks. What they save shows up for the office and the parents at once.
                        </SectionHead>
                        <PhoneHand phone={PHONE} items={[
                            { src: teacherTodayImg, alt: 'CoachOne teacher app Today screen with attendance for the class, items waiting for the teacher and today’s schedule', caption: 'Today: class, tasks and schedule' },
                            { src: teacherRegisterImg, alt: 'CoachOne teacher app class register with present, absent and leave buttons for each student', caption: 'Register: tap only the exceptions' },
                            { src: teacherHomeworkImg, alt: 'CoachOne teacher app homework feed with a button to set homework and mark submissions', caption: 'Homework and submissions' },
                            { src: teacherMarksImg, alt: 'CoachOne teacher app marks sheets still to enter and submitted sheets waiting for approval', caption: 'Marks sheets and approval' },
                        ]} />
                        <RuledPoints cols={2} points={TEACHER_POINTS} />
                    </div>
                </section>

                {/* Roles */}
                <section id="roles" className="bg-white py-20 lg:py-28 scroll-mt-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
                        <div className="lg:col-span-4">
                            <SectionHead title="Everyone sees what they should, and no more">
                                Each person signs in with a role. A class teacher sees their own sections, the accountant sees fees, and an audit log records who changed what.
                            </SectionHead>
                            <ul className="mt-8 space-y-3 text-sm text-gray-700">
                                <li className="flex items-start"><History className="w-4 h-4 text-[#01696f] mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" /> Audit log of every change</li>
                                <li className="flex items-start"><ShieldCheck className="w-4 h-4 text-[#01696f] mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" /> Each school’s records kept separate from every other school’s</li>
                                <li className="flex items-start"><Laptop className="w-4 h-4 text-[#01696f] mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" /> Office on the web, parents and teachers on the phone</li>
                            </ul>
                        </div>
                        <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10">
                            {ROLES.map(([role, text]) => (
                                <li key={role} className="border-t border-[#032b2e]/15 py-6">
                                    <h3 className="font-bold text-lg text-[#032b2e]">{role}</h3>
                                    <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <SchoolSteps
                    id="start"
                    title="From demo to your first register"
                    intro="You do not need to move the whole school in a day. Start with the modules you need and add the rest."
                    steps={STEPS}
                />

                {/* Pricing */}
                <section id="pricing" className="bg-[#f3f6f4] py-20 lg:py-28 scroll-mt-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHead title={`From ${rupees(BASE_RATE)} per student per month`}>
                            One base price for the whole school office, the parent app and the teacher app. Add certificates, online fee payment, weekly reports and board prep only if you want them. Pay for the year upfront and take {Math.round(ANNUAL_DISCOUNT * 100)}% off.
                        </SectionHead>
                        <div className="mt-12 grid md:grid-cols-3 gap-x-10">
                            {TIERS.map((t) => (
                                <div key={t.id} className="border-t-[3px] border-[#032b2e] pt-5 pb-8">
                                    <h3 className="font-bold text-lg text-[#032b2e]">{t.name}</h3>
                                    <p className="mt-2 font-display text-5xl text-[#01696f] tabular-nums leading-none">{rupees(t.rate)}</p>
                                    <p className="mt-1 text-sm text-gray-500">per student per month, before GST</p>
                                    <p className="mt-4 text-sm text-gray-600 leading-relaxed">{t.who}</p>
                                </div>
                            ))}
                        </div>
                        <p className="mt-2 max-w-3xl text-sm text-gray-600 leading-relaxed">
                            Board prep is {rupees(ADDONS.find((a) => a.id === 'boardprep').rate)} per student in Class 10 and 12. Minimum bill {rupees(MIN_MONTHLY_BILL)} a month. Try it first with a free {PILOT_DAYS}-day pilot for up to {PILOT_STUDENTS} students.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <Link to="/coachone/schools/pricing#calculator" className="bg-[#01696f] hover:bg-[#015257] text-white px-6 py-4 rounded-xl inline-flex items-center justify-center whitespace-nowrap transition-colors font-bold text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01696f]">
                                Build your own plan
                            </Link>
                            <Link to="/coachone/schools/pricing" className="border border-[#01696f]/40 text-[#01696f] hover:bg-[#01696f]/10 px-6 py-4 rounded-xl inline-flex items-center justify-center whitespace-nowrap transition-colors font-bold text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01696f]">
                                See everything that is included
                            </Link>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section id="faq" className="bg-white py-20 lg:py-28 scroll-mt-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
                        <div className="lg:col-span-4">
                            <div className="lg:sticky lg:top-24">
                                <SectionHead title="School management software: questions we get asked" />
                            </div>
                        </div>
                        <div className="lg:col-span-8"><FaqList faqs={FAQS} /></div>
                    </div>
                </section>

                <CtaBand
                    location="schools_final"
                    demoTo={DEMO}
                    title="See your school in CoachOne."
                    body="In 20 minutes we walk through the morning brief, attendance, fees and the parent and teacher apps, and confirm the price for your number of students."
                />
            </main>
            <Footer />
        </div>
    );
}
