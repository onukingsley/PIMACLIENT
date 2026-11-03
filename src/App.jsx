import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { seedDataIfNeeded } from '@/lib/dataStore';
import AppLayout from '@/components/layout/AppLayout';

// Auth
import LoginPage from '@/pages/auth/LoginPage';

// Admin
import AdminDashboard from '@/pages/admin/AdminDashboard';
import StaffManagement from '@/pages/admin/StaffManagement';

// Clerk




// Pharmacy
import PharmacyDashboard from '@/pages/pharmacy/PharmacyDashboard';
import DrugDispensing from '@/pages/pharmacy/DrugDispensing';
import DrugStock from '@/pages/pharmacy/DrugStock';

// Nurse



// Shared
import ProfilePage from '@/pages/shared/ProfilePage';
import SettingsPage from '@/pages/shared/SettingsPage';
import {
    adminUserManagement,
    diagnosisStore,
    drugStore,
    labStore,
    paymentStore,
    salaryLeaveStore,
    UnitReportStore,
    userStore
} from "./store/store.jsx";
import AuthLayout from "./components/layout/authLayout.jsx";
import ClerkLayout from "./components/layout/ClerkLayout.jsx";
import DoctorLayout from "./components/layout/DoctorLayout.jsx";
import LabLayout from "./components/layout/LabLayout.jsx";
import NurseLayout from "./components/layout/NurseLayout.jsx";
import PharmacyLayout from "./components/layout/PharmacyLayout.jsx";
import AccountingLayout from "./components/layout/AccountingLayout.jsx";
import AdminLayout from "./components/layout/AdminLayout.jsx";
import axiosClient from "./service/axiosClient.js";
import PatientDetailsPage from "./pages/patient/PatientDetails.jsx";
import DiagnosisDetailsPage from "./pages/doctor/DiagnosisDetail.jsx";
import AllDiagnosis from "./pages/patient/AllDiagnosis.jsx";
import AllPatient from "./pages/patient/AllPatient.jsx";
import AllConsultaion from "./pages/patient/AllConsultation.jsx";
import DiagnosisEdit from "./pages/doctor/DiagnosisEdit.jsx";
import AddDiagnosisReport from "./pages/doctor/addDiagnosisReport.jsx";
import DiagnosisReportPage from "./pages/doctor/DIagnosisReporDetails.jsx";
import DiagnosisReportEdit from "./pages/doctor/DiagnosisReportEdit.jsx";
import AllDiagnosisReport from "./pages/doctor/AllDiagnosisReport.jsx";
import SaleDetailPage from "./pages/pharmacy/SalesDetais.jsx";
import PharmacyPatientDetailsPage from "./pages/pharmacy/PharmacyPatientDetail.jsx";
import DrugSales from "./pages/pharmacy/DrugSales.jsx";
import DrugRequestPage from "./pages/pharmacy/DrugRequest.jsx";
import LabOverview from "./pages/lab/LabOverview.jsx";
import AllLabPatient from "./pages/lab/AllLabPatient.jsx";
import LabStock from "./pages/lab/LabStock.jsx";
import AllLabTest from "./pages/lab/AllLabTest.jsx";
import AddLabStock from "./pages/lab/AddLabStock.jsx";
import NurseOverview from "./pages/nurse/NurseOverview.jsx";
import NurseDiagnosisDetail from "./pages/nurse/NurseDiagnosisDetail.jsx";
import NurseAllDiagnosisReport from "./pages/nurse/NurseAllDiagnosisReport.jsx";
import NurseAddDiagnosisReport from "./pages/nurse/NurseAddDiagnosisReport.jsx";
import NurseDiagnosisReportPage from "./pages/nurse/NurseDiagnosisReportDetail.jsx";
import NurseDiagnosisReportEdit from "./pages/nurse/NurseEditDiagnosisReport.jsx";
import NurseAllPatient from "./pages/nurse/AllNursePatient.jsx";
import ClerkConsultation from "./pages/clerk/ClerkConsultation.jsx";
import ClerkPatientDetailsPage from "./pages/clerk/ClerkPatientDetails.jsx";
import PaymentPage from "./pages/finance/PaymentPage.jsx";
import Settlement from "./pages/finance/Settlement.jsx";
import SettlementPage from "./pages/finance/Settlement.jsx";
import GenerateInvoice from "./pages/finance/GenerateInvoice.jsx";
import InvoiceDetails from "./pages/finance/InvoiceDetails.jsx";
import QrPatientRegistration from "./pages/clerk/QrPatientRegistration.jsx";
import PatientEnrollment from "./pages/finance/EnrollmentPayment.jsx";
import Pnl from "./pages/finance/PnL.jsx";
import AdminOverview from "./pages/admin/AdminOverview.jsx";
import AdminPnl from "./pages/admin/AdminPnL.jsx";
import StaffRegistration from "./pages/admin/StaffRegistration.jsx";
import StaffEdit from "./pages/admin/StaffEdit.jsx";
import PatientManagement from "./pages/admin/PatientManagement.jsx";
import PatientEdit from "./pages/patient/PatientEdit.jsx";
import AdminDrugStock from "./pages/admin/AdminDrugStock.jsx";
import AdminLabStock from "./pages/admin/AdminLabStock.jsx";
import AdminPayment from "./pages/admin/AdminPayment.jsx";
import AdminRate from "./pages/admin/AdminRates.jsx";
import AdminRates from "./pages/admin/AdminRates.jsx";
import AdminDrugSales from "./pages/admin/AdminDrugSales.jsx";
import AdminLabTest from "./pages/admin/AdminLabTest.jsx";
import ManagerLayout from "./components/layout/ManagerLayout.jsx";
import FinanceDashboard from "./pages/finance/FinanceDashboard.jsx";
import SalaryAllowances from "./pages/finance/SalaryAllowances.jsx";
import ProfitLossAnalysis from "./pages/finance/ProfitLossAnalysis.jsx";
import SalesDrug from "./pages/pharmacy/SalesDrug.jsx";
import SalesDrugSales from "./pages/pharmacy/SalesDrugSales.jsx";
import Hero from "./components/common/HeroSlide.jsx";
import HeroSlider from "./pages/landing pages/HomePage.jsx";
import Subscription from "./pages/landing pages/Subscription.jsx";
import Onboarding from "./pages/landing pages/OnboardingPage.jsx";
import About from "./pages/landing pages/AboutPage.jsx";
import Contact from "./pages/landing pages/Contact.jsx";

function RoleRedirect() {
  const { isAuthenticated, user } = userStore();

  return <Navigate to={`/${user?.user_role}`} replace />;
}

function PaymentCollection() {
    return null;
}

function App() {
  const { user,setDoctor,doctor,setNurse,setClerk,setAccountant,setLabScientist,setPharmasist } = userStore();
  const {setLabStock,setLabRestockRequest,setLabTest,setLabLowStock,setLabPendingStock,setMyLabRestockRequest,setPendingLabRestockRequest,setAllLabTest,setLabOutOfStock} = labStore()
  const {setReport} = UnitReportStore()
  const {setUsers,setPatient,setStaff,setDailyPatient,setTotalPatient,setnoOfStaff,setApprovedAndPendingStockRequest,setTotalPaidAndUnpaidConsultation,setTotalPaidAndUnpaidDrugSale,setTotalPaidAndUnpaidLabTest,setPendingAndApprovedDrugStock,setApprovedAndPendingLabStockRequest,setApprovedAndPendingLabStock, setPatients,setLabScientists,setClerks,setAccountants,setDoctors,setNurses,setPharmasists} = adminUserManagement()
  const {setAwaitingConsultation,setConsultations, setDailyConsultation, setPendingConsultation, setDiagnosisReport, setDoctorsDiagnosis,setInwardDiagnosis,setOutPatientDiagnosis,setTotalDailyConsultation,setTotalPendingConsultation} = diagnosisStore()
  const {setPayment,setCreditPayment,setDebitPayment,setRate,setTotalRevenue,setTotalExpenses,setTotalSalary,setTotalConsultation,setTotalDrugSale,setTotalLabTest,setDeptChart,setPnlChart, setLabPnlChart,setDrugPnlChart,setTotalDrugExpenses,setTotalLabExpenses,setNetProfit,setGrossMargin,setExpensesChart,setTotalEnrollment,setPendingPayment, setConsultationRate,setEnrollmentRate,setLabTestRate,setDrugQuantitySoldChart,setDrugRemainingChart,setDrugRevenueChart,setDrugSalesChart,setLabTestCount,setLabTestRevenue} = paymentStore()
  const {setAvailableDrugs,setDrugs,setAllDrugSale,setDailyDrugSale,setDrugSale,setExpiredDrug,setAlmostExpired,setMyDrugRestockRequest,setPendingDrugRestockRequest,setDrugRestockRequest,setPendingDrugs,setLowStock,setOutOfStock} = drugStore()
  const {setLeaveApplication,setsalaryallowance,setPendingLeaveApplication,setApprovedLeaveApplication,setDeniedLeaveApplication} = salaryLeaveStore()

  useEffect(()=>{
      switch (user?.user_role){

          case 'manager':
              axiosClient.get('/getPharmasistOverview')
                  .then(({data})=>{
                      console.log(data)
                      setLowStock(Object.values(data.data.lowStock))
                      setOutOfStock(Object.values(data.data.outOfStock))
                      setDrugs(data.data.allDrugs)
                      setPendingDrugRestockRequest(data.data.pendingRestock)
                      setPendingDrugs(Object.values(data.data.pendingRequest))
                      setDrugSale(data.data.pharmasist.sales)
                      setDailyDrugSale(data.data.dailyDrugSales)

                      setDrugRestockRequest(data.data.restockRequest)
                      setExpiredDrug(data.data.expiredDrug)
                      setAlmostExpired(data.data.almostExpired)
                      setTotalRevenue(data.data.totalDailyRevenue)
                      setCreditPayment(data.dailyRevenue)
                      setTotalExpenses(data.data.totalDailyExpenses)
                      setDebitPayment(data.data.dailyExpenses)

                      setDrugSalesChart(data.data.drugSalesChart)
                      setDrugRevenueChart(data.data.drugRevenueChart)
                      setDrugRemainingChart(data.data.drugRemainingChart)
                      setDrugQuantitySoldChart(data.data.drugQuantitySoldChart)

                      setDrugPnlChart(data.data.drugAreaChat)
                      setPnlChart(data.data.areaChat)



                      setReport(data.data.unitReport)


                  })

                  .catch(e=>console.log(e))
              break;

              case 'admin':
              axiosClient.get('/getAdminOverview')
                  .then(({data})=>{
                      console.log(data)
                      setLowStock(Object.values(data.data.lowStock))
                      setOutOfStock(Object.values(data.data.outOfStock))
                      setDrugs(data.data.allDrugs)
                      setPendingDrugRestockRequest(data.data.pendingRestock)
                      setPendingDrugs(Object.values(data.data.pendingRequest))
                      setDrugSale(data.data.sales)
                      setAllDrugSale(data.data.sales)

                      setDrugRestockRequest(data.data.restockRequest)
                      setExpiredDrug(data.data.expiredDrug)
                      setAlmostExpired(data.data.almostExpired)
                      setTotalRevenue(data.data.totalRevenue)
                      setCreditPayment(data.revenue)
                      setTotalExpenses(data.data.totalExpenses)
                      setDebitPayment(data.data.expenses)

                      setDrugSalesChart(data.data.drugSalesChart)
                      setDrugRevenueChart(data.data.drugRevenueChart)
                      setDrugRemainingChart(data.data.drugRemainingChart)
                      setDrugQuantitySoldChart(data.data.drugQuantitySoldChart)

                      setDrugPnlChart(data.data.drugAreaChat)
                      setPnlChart(data.data.areaChat)



                      setReport(data.data.unitReport)


                  })

                  .catch(e=>console.log(e))
              break;

              case 'sales':
              axiosClient.get('/getSalesOverview')
                  .then(({data})=>{
                      console.log(data)
                      setDrugs(data.data.allDrugs)
                      setAvailableDrugs(data.data.availableDrugs)
                      setReport(data.data.unitReport)
                      setLowStock(Object.values(data.data.lowStock))
                      setOutOfStock(Object.values(data.data.outOfStock))
                      setDrugSale(data.data.dailySales)
                      console.log(data.data.dailySales)
                      setDailyDrugSale(data.data.dailySales)
                      setDrugRestockRequest(data.data.pendingRestock)
                      console.log(data.data.pendingRestock)
                      setPendingDrugs(Object.values(data.data.pendingRequest))
                      setAlmostExpired(data.data.almostExpiredDrug)
                      setExpiredDrug(data.data.expiredDrug)
                      console.log(data.data.expiredDrug)
                      console.log(data.data.almostExpiredDrug)
                  })

                  .catch(e=>console.log(e))
              break;




         /* case 'clerk':
              axiosClient.get('/getClerkOverview')
                  .then(({data})=>{
                      setsalaryallowance(data.data.clerk.user.salaryAllowances)
                      setLeaveApplication(data.data.clerk.user.leaveApplication)
                      setReport(data.unitReport)
                      setPendingConsultation(data.data.pendingConsultation)
                      setDailyConsultation(data.data.dailyConsultation)
                      setTotalDailyConsultation(data.data.noOfDailyConsultation)
                      setTotalPendingConsultation(data.data.noOfPendingConsultation)
                      setInwardDiagnosis(Object.values(data.data.inwardPatient))
                      setOutPatientDiagnosis(Object.values(data.data.outPatient))
                      setDailyPatient(data.data.dailyPatient)
                      setPatient(data.data.allPatient)
                      setTotalPatient(data.data.totalPatient)
                      setRate(data.data.rates)
                      setClerk(data.data.clerk)
                  })

                  .catch(e=>console.log(e))
              break;
*/

      }





  },[user])
  useEffect(() => {
    seedDataIfNeeded();
  }, []);

  // If not authenticated, show only login page without AppLayout


  // If authenticated, show all routes with AppLayout

  return (
      <Routes>



        <Route path="/" element={<HeroSlider />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/qrEnrollment/:id" element={<QrPatientRegistration />} />

       {/* <Route element={<ClerkLayout/>}>
          <Route path="/clerk" element={<ClerkDashboard />} />
          <Route path="/clerk/registration" element={<PatientRegistration />} />
          <Route path="/clerk/consultation" element={<ClerkConsultation />} />
            <Route path="/clerk/patientDetail/:id" element={<ClerkPatientDetailsPage />} />
          <Route path="/clerk/patients" element={<PatientRecords />} />
          <Route path="/clerk/payments" element={<PaymentCollection />} />
          <Route path="/clerk/queue" element={<ClerkDashboard />} />
          <Route path="/labprofile" element={<ProfilePage />} />
          <Route path="/labsettings" element={<SettingsPage />} />
        </Route>
*/}

            {/* Sales Dashboard*/}
          <Route element={<PharmacyLayout/>}>

              <Route path="/sales/sales/new" element={<SalesDrug />} />

              <Route path="/sales" element={<PharmacyDashboard />} />
              <Route path="/sales/stock" element={<DrugStock />} />
              <Route path="/sales/saleDetails" element={<SaleDetailPage />} />

              <Route path="/sales/requests" element={<DrugRequestPage />} />
              <Route path="/sales/sales" element={<SalesDrugSales />} />

              <Route path="/sales/all-sales" element={<PharmacyDashboard />} />
              <Route path="/pharmacyprofile" element={<ProfilePage />} />
              <Route path="/pharmacysettings" element={<SettingsPage />} />
          </Route>


          {/*Manager Dashboard*/}

          <Route element={<ManagerLayout/>}>
              <Route path="/manager" element={<AdminOverview />} />
              {/*<Route path="/admin" element={<AdminDashboard />} />*/}
              <Route path="/manager/staff" element={<StaffManagement />} />
              <Route path="/manager/sales/new" element={<AddDiagnosisReport />} />

              <Route path="/manager/editStaff" element={<StaffEdit />} />
              <Route path="/manager/drugs" element={<AdminDrugStock />} />
              <Route path="/manager/sales/new" element={<AddDiagnosisReport />} />
              <Route path="/manager/drugSale" element={<AdminDrugSales />} />

              {/*this is supposed to have the following tables, drugs, batches(natch no),addBatch, expiring Drugs, expired Drugs */}
              <Route path="/manager/drugBatch" element={<AdminDrugSales />} />
              <Route path="/manager/payment" element={<AdminPayment />} />
              <Route path="/manager/staffEnrollment" element={<StaffRegistration />} />
              <Route path="/manager/pnl" element={<AdminPnl />} />
              <Route path="/manager/departments" element={<AdminDashboard />} />
              <Route path="/manager/reports" element={<AdminDashboard />} />
              <Route path="/manager/config" element={<SettingsPage />} />
              <Route path="/adminProfile" element={<ProfilePage />} />

          </Route>


          {/*admin Dashboard*/}

          <Route element={<AdminLayout/>}>
              <Route path="/admin" element={<AdminOverview />} />
              {/*<Route path="/admin" element={<AdminDashboard />} />*/}
              <Route path="/admin/staff" element={<StaffManagement />} />
              <Route path="/admin/editStaff" element={<StaffEdit />} />
              <Route path="/admin/drugs" element={<AdminDrugStock />} />
              <Route path="/admin/sales/new" element={<AddDiagnosisReport />} />
              <Route path="/admin/drugSale" element={<AdminDrugSales />} />

              {/*this is supposed to have the following tables, drugs, batches(natch no),addBatch, expiring Drugs, expired Drugs */}
              <Route path="/admin/drugBatch" element={<AdminDrugSales />} />
              <Route path="/admin/payment" element={<AdminPayment />} />
              <Route path="/admin/staffEnrollment" element={<StaffRegistration />} />
              <Route path="/admin/pnl" element={<AdminPnl />} />
              <Route path="/admin/departments" element={<AdminDashboard />} />
              <Route path="/admin/reports" element={<AdminDashboard />} />
              <Route path="/admin/config" element={<SettingsPage />} />
              <Route path="/adminProfile" element={<ProfilePage />} />

          </Route>



















              <Route element={<PharmacyLayout/>}>
                  <Route path="/pharmasist" element={<PharmacyDashboard />} />
                  <Route path="/pharmacy/dispense" element={<DrugDispensing />} />
                  <Route path="/pharmacy/stock" element={<DrugStock />} />
                  <Route path="/pharmacy/saleDetails" element={<SaleDetailPage />} />
                  <Route path="/pharmacy/patientDetails" element={<PharmacyPatientDetailsPage />} />
                  <Route path="/pharmacy/requests" element={<DrugRequestPage />} />
                  <Route path="/pharmacy/sales" element={<DrugSales />} />
                  <Route path="/pharmacy/all-sales" element={<PharmacyDashboard />} />
                  <Route path="/pharmacyprofile" element={<ProfilePage />} />
                  <Route path="/pharmacysettings" element={<SettingsPage />} />
              </Route>

          <Route element={<AccountingLayout/>}>
              <Route path="/accountant" element={<FinanceDashboard />} />
              <Route path="/finance/payments" element={<PaymentPage />} />
              <Route path="/finance/invoice" element={<GenerateInvoice />} />
              <Route path="/finance/invoiceDetails" element={<InvoiceDetails />} />
              <Route path="/finance/settlement" element={<SettlementPage />} />
              <Route path="/finance/enrollment" element={<PatientEnrollment />} />
              {/*<Route path="/finance/pl-analysis" element={<ProfitLossAnalysis />} />*/}
              <Route path="/finance/pl-analysis" element={<Pnl />} />
              <Route path="/finance/salary" element={<SalaryAllowances />} />
              <Route path="/finance/purchases" element={<FinanceDashboard />} />
              <Route path="/finance/reports" element={<ProfitLossAnalysis />} />
              <Route path="/finance/billing" element={<PaymentCollection />} />
              <Route path="/accountprofile" element={<ProfilePage />} />
              <Route path="/accountsettings" element={<SettingsPage />} />
          </Route>

          <Route element={<AdminLayout/>}>
            <Route path="/admin" element={<AdminOverview />} />
            {/*<Route path="/admin" element={<AdminDashboard />} />*/}
            <Route path="/admin/staff" element={<StaffManagement />} />
            <Route path="/admin/patient" element={<PatientManagement />} />
            <Route path="/admin/editStaff" element={<StaffEdit />} />
            <Route path="/admin/editPatient" element={<PatientEdit />} />
            <Route path="/admin/drugs" element={<AdminDrugStock />} />
            <Route path="/admin/drugSale" element={<AdminDrugSales />} />
            <Route path="/admin/labTest" element={<AdminLabTest />} />
            <Route path="/admin/payment" element={<AdminPayment />} />
            <Route path="/admin/labStock" element={<AdminLabStock />} />
            <Route path="/admin/rates" element={<AdminRates/>} />
            <Route path="/admin/staffEnrollment" element={<StaffRegistration />} />
            <Route path="/admin/pnl" element={<AdminPnl />} />
            <Route path="/admin/departments" element={<AdminDashboard />} />
            <Route path="/admin/reports" element={<AdminDashboard />} />
            <Route path="/admin/config" element={<SettingsPage />} />
            <Route path="/adminProfile" element={<ProfilePage />} />

          </Route>

        <Route element={<AppLayout />}>

            {/* Root Redirect */}
          {/*  <Route
                path="/"
                element={<Navigate to={`/${user?.user_role}`} replace />}
            />*/}

            {/* Shared */}
          {/*  <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />*/}

            {/* Admin */}


            {/* Pharmacy */}


            {/* Nurse */}


            {/* Finance */}


            {/* Secretary */}

            {/* 404 Redirect */}
           {/* <Route
                path="*"
                element={<Navigate to={`/${user?.user_role}`} replace />}
            />*/}

          </Route>


      </Routes>
  );
}

export default App;