import React, {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { useBills, useDrugSales, usePurchases, useStaff } from '@/hooks/useData';
import { formatCurrency } from '@/lib/formatters';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {Banknote, TrendingUp, TrendingDown, Wallet, ArrowRight, AlertCircle, Calendar} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import {
    adminUserManagement,
    diagnosisStore,
    drugStore,
    labStore,
    paymentStore,
    salaryLeaveStore,
    UnitReportStore, userStore
} from "../../store/store.jsx";
import { DateRangePicker } from 'react-date-range';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { format } from 'date-fns';
import axiosClient from "../../service/axiosClient.js";

const OwnerPnl = () => {
    const navigate = useNavigate();

    const {setPendingPayment, setConsultationRate,setEnrollmentRate,setLabTestRate,setDrugQuantitySoldChart,setDrugRemainingChart,setDrugRevenueChart,setDrugSalesChart,setLabTestCount,setLabTestRevenue,
        totalRevenue,totalConsultation,deptChart,totalDrugSale,totalExpenses,totalLabTest,totalSalary,pnlChart, payments,
        setPayment,drugRevenueChart,drugQuantitySoldChart,drugRemainingChart,drugSalesChart,setCreditPayment,setDebitPayment,setRate,setTotalRevenue,setTotalExpenses,setTotalSalary,setTotalConsultation,setTotalDrugSale,setTotalLabTest,setDeptChart,setPnlChart,drugPnlChart,labPnlChart,setTotalDrugExpenses,setLabPnlChart,setDrugPnlChart,setTotalLabExpenses,setGrossMargin,setNetProfit,totalDrugExpenses,totalLabExpenses,grossMargin,netProfit,expensesChart,setExpensesChart,setTotalEnrollment,totalEnrollment
    } = paymentStore()

    const { user,setDoctor,doctor,setNurse,setClerk,setAccountant,setLabScientist,setPharmasist } = userStore();
    const {setLabStock,setLabRestockRequest,setLabTest,setLabLowStock,setLabPendingStock,setMyLabRestockRequest,setPendingLabRestockRequest,setAllLabTest,setLabOutOfStock} = labStore()
    const {setReport} = UnitReportStore()
    const {setUsers,setPatient,setStaff,setDailyPatient,setTotalPatient,setnoOfStaff,setApprovedAndPendingStockRequest,setTotalPaidAndUnpaidConsultation,setTotalPaidAndUnpaidDrugSale,setTotalPaidAndUnpaidLabTest,setPendingAndApprovedDrugStock,setApprovedAndPendingLabStockRequest,setApprovedAndPendingLabStock, setPatients,setLabScientists,setClerks,setAccountants,setDoctors,setNurses,setPharmasists,setSalesPerson,setManager,setAdmins} = adminUserManagement()
    const {setAwaitingConsultation,setConsultations, setDailyConsultation, setPendingConsultation, setDiagnosisReport, setDoctorsDiagnosis,setInwardDiagnosis,setOutPatientDiagnosis,setTotalDailyConsultation,setTotalPendingConsultation} = diagnosisStore()
    const {setAvailableDrugs,setDrugs,setAllDrugSale,setDailyDrugSale,setDrugSale,setExpiredDrug,setAlmostExpired,setMyDrugRestockRequest,setPendingDrugRestockRequest,setDrugRestockRequest,setPendingDrugs,setLowStock,setOutOfStock,setGroupedDrugBatch} = drugStore()
    const {setLeaveApplication,setsalaryallowance,setPendingLeaveApplication,setApprovedLeaveApplication,setDeniedLeaveApplication} = salaryLeaveStore()


    const {consultations} = diagnosisStore()

    const [dateRange, setDateRange] = useState({
        startDate: new Date(),
        endDate: new Date(),
        key: 'selection',
    });





    const { bills } = useBills();
    const { sales } = useDrugSales();
    const { purchases } = usePurchases();
    const { staff } = useStaff();

    //const totalRevenue = bills.filter(b => b.paymentStatus === 'paid').reduce((sum, b) => sum + b.amountPaid, 0);
    const pendingRevenue = bills.filter(b => b.paymentStatus === 'pending').reduce((sum, b) => sum + b.balance, 0);
    const totalDrugSales = sales.filter(s => s.paymentStatus === 'paid').reduce((sum, s) => sum + s.amountPaid, 0);
    const totalPurchases = purchases.reduce((sum, p) => sum + p.totalAmount, 0);
    const monthlySalary = staff.reduce((sum, s) => {
        const allowances = s.allowances.reduce((a, all) => a + all.amount, 0);
        return sum + s.salary + allowances;
    }, 0);

    const revenueData = [
        { month: 'Jan', revenue: 1250000, expenses: 980000 },
        { month: 'Feb', revenue: 1420000, expenses: 1050000 },
        { month: 'Mar', revenue: 1380000, expenses: 1100000 },
        { month: 'Apr', revenue: 1650000, expenses: 1200000 },
    ];

    const departmentRevenue = [
        { dept: 'Consultation', amount: totalConsultation || 0 },
        { dept: 'Laboratory', amount: totalLabTest || 0 },
        { dept: 'Pharmacy', amount: totalDrugSale || 0 },
        //{ dept: 'Procedures', amount: 180000 },
        //{ dept: 'Room', amount: 120000 },
    ];
    const expenseBreakdown = [
        { name: 'Lab Expenses', value: totalLabExpenses },
        { name: 'Payroll', value: totalSalary },
        { name: 'Utilities', value: 150000 },
        { name: 'Maintenance', value: 80000 },
        { name: 'Other', value: 50000 },
    ];


    const [isOpen, setIsOpen] = useState(false);

    const handleApply = () => {
        const payload = {
            start_date: format(dateRange.startDate, 'yyyy-MM-dd'),
            end_date: format(dateRange.endDate, 'yyyy-MM-dd'),
        };

        console.log(payload)

        axiosClient.get(`/getAdminOverview?start_date=${payload.start_date}&end_date=${payload.end_date}`
        )
            .then(({data})=>{
                console.log(data)
                setLowStock(Object.values(data.data.lowStock))
                setOutOfStock(Object.values(data.data.outOfStock))
                setDrugs(data.data.allDrugs)
                setPendingDrugRestockRequest(data.data.pendingRestock)
                setPendingAndApprovedDrugStock(Object.values(data.data.pendingRequest),[])
                setPendingDrugs(Object.values(data.data.pendingRequest))
                setDrugSale(data.data.sales)
                setTotalDrugSale(data.data.sales.length)
                setAllDrugSale(data.data.sales)
                setAvailableDrugs(data.data.availableDrugs)
                setGroupedDrugBatch(data.data.groupedBatch)


                setDrugRestockRequest(data.data.restockRequest)
                setApprovedAndPendingStockRequest(Object.values(data.data.pendingRestock),data.data.allRestock)
                setExpiredDrug(data.data.expiredDrug)
                console.log(data.data.expiredDrug)
                setAlmostExpired(data.data.almostExpiredDrug)
                setTotalRevenue(data.data.totalRevenue)
                setCreditPayment(data.revenue)
                setTotalExpenses(data.data.totalExpenses)
                setDebitPayment(data.data.expenses)

                setDrugSalesChart(data.data.drugSalesChart)
                setDrugRevenueChart(data.data.drugRevenueChart)
                setDrugRemainingChart(data.data.drugRemainingChart)
                setDrugQuantitySoldChart(data.data.drugQuantitySoldChart)

                setDrugPnlChart(data.data.drugPnlAreaChart)
                setPnlChart(data.data.pnlAreaChart)

                console.log(data.data.pnlAreaChart)

                setGrossMargin(data.data.grossMargin)
                setNetProfit(data.data.netProfit)
                setUsers(Object.values(data.data.users))

                setManager(Object.values(data.data.manager),Object.values(data.data.manager).length)
                setAdmins(Object.values(data.data.admin), Object.values(data.data.admin).length)
                setSalesPerson(Object.values(data.data.salesPerson), Object.values(data.data.salesPerson)?.length)






                setReport(data.data.unitReport)


            })

            .catch(e=>console.log(e))

        setIsOpen(false);
    };

    const handleClear = () => {
        setDateRange({
            startDate: new Date(),
            endDate: new Date(),
            key: 'selection',
        });
        axiosClient.get(`/getAdminOverview`
        )
            .then(({data})=>{
                console.log(data)
                setLowStock(Object.values(data.data.lowStock))
                setOutOfStock(Object.values(data.data.outOfStock))
                setDrugs(data.data.allDrugs)
                setPendingDrugRestockRequest(data.data.pendingRestock)
                setPendingAndApprovedDrugStock(Object.values(data.data.pendingRequest),[])
                setPendingDrugs(Object.values(data.data.pendingRequest))
                setDrugSale(data.data.sales)
                setTotalDrugSale(data.data.sales.length)
                setAllDrugSale(data.data.sales)
                setAvailableDrugs(data.data.availableDrugs)
                setGroupedDrugBatch(data.data.groupedBatch)


                setDrugRestockRequest(data.data.restockRequest)
                setApprovedAndPendingStockRequest(Object.values(data.data.pendingRestock),data.data.allRestock)
                setExpiredDrug(data.data.expiredDrug)
                console.log(data.data.expiredDrug)
                setAlmostExpired(data.data.almostExpiredDrug)
                setTotalRevenue(data.data.totalRevenue)
                setCreditPayment(data.revenue)
                setTotalExpenses(data.data.totalExpenses)
                setDebitPayment(data.data.expenses)

                setDrugSalesChart(data.data.drugSalesChart)
                setDrugRevenueChart(data.data.drugRevenueChart)
                setDrugRemainingChart(data.data.drugRemainingChart)
                setDrugQuantitySoldChart(data.data.drugQuantitySoldChart)

                setDrugPnlChart(data.data.drugPnlAreaChart)
                setPnlChart(data.data.pnlAreaChart)

                console.log(data.data.pnlAreaChart)

                setGrossMargin(data.data.grossMargin)
                setNetProfit(data.data.netProfit)
                setUsers(Object.values(data.data.users))

                setManager(Object.values(data.data.manager),Object.values(data.data.manager).length)
                setAdmins(Object.values(data.data.admin), Object.values(data.data.admin).length)
                setSalesPerson(Object.values(data.data.salesPerson), Object.values(data.data.salesPerson)?.length)






                setReport(data.data.unitReport)


            })

            .catch(e=>console.log(e))

        setIsOpen(false);
    };

    const getDisplayText = () => {
        if (!dateRange) return 'Select date range';
        const start = format(dateRange.startDate, 'MMM dd, yyyy');
        const end = format(dateRange.endDate, 'MMM dd, yyyy');
        if (start === end) return start;
        return `${start} - ${end}`;
    };




    return (
        <div className="space-y-6">
            {/*<PageHeader title="Financial Dashboard" subtitle="Revenue, expenses and financial analytics" actions={<Button onClick={() => navigate('/finance/pl-analysis')}><TrendingUp className="w-4 h-4 mr-2" />P&L Analysis</Button>} />*/}
            <PageHeader title="Financial Dashboard" subtitle="Revenue, expenses and financial analytics" actions={
                <>
                    <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <Calendar className="mr-2 h-4 w-4" />
                        <span>{getDisplayText()}</span>
                    </Button>

                    {isOpen && (
                        <div className="absolute right-0 top-0 z-50 mt-2 bg-white rounded-lg shadow-2xl border p-4">
                            <DateRangePicker
                                ranges={[dateRange]}
                                onChange={(item) => setDateRange(item.selection)}
                                moveRangeOnFirstSelection={false}
                                months={1}
                                direction="horizontal"
                                className="date-range-custom"
                            />
                            <div className="flex justify-end gap-2 mt-4 pt-4 border-t">
                                <Button variant="ghost" size="sm" onClick={handleClear}>
                                    Clear
                                </Button>
                                <Button size="sm" onClick={handleApply}>
                                    Apply
                                </Button>
                            </div>
                        </div>
                    )}
                </>

            } />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Daily Revenue" value={parseInt(totalRevenue).toLocaleString()} change={12.5} changeLabel="vs last month" icon={<Banknote className="w-5 h-5" />} color="bg-green-500" />
                <StatCard title="Daily Expenses" value={parseInt(totalExpenses).toLocaleString()} change={12.5} changeLabel="vs last month" icon={<Banknote className="w-5 h-5" />} color="bg-red-500" />
                {/* <StatCard title="Lab Expenses" value={parseInt(totalLabExpenses).toLocaleString()} icon={<AlertCircle className="w-5 h-5" />} color="bg-yellow-500" />
                <StatCard title="Lab Revenue" value={parseInt(totalLabTest).toLocaleString()} icon={<AlertCircle className="w-5 h-5" />} color="bg-yellow-500" />
                <StatCard title="Drug Sales Revenue" value={parseInt(totalDrugSale).toLocaleString()} change={8.2} changeLabel="vs last month" icon={<TrendingUp className="w-5 h-5" />} color="bg-blue-500" />
                <StatCard title="Drug Expenses" value={parseInt(totalDrugExpenses).toLocaleString()} change={8.2} changeLabel="vs last month" icon={<TrendingUp className="w-5 h-5" />} color="bg-blue-500" />
                <StatCard title="Consultation" value={parseInt(totalConsultation).toLocaleString()} change={8.2} changeLabel="vs last month" icon={<TrendingUp className="w-5 h-5" />} color="bg-blue-500" />
                <StatCard title="Enrollment" value={parseInt(totalEnrollment).toLocaleString()} change={8.2} changeLabel="vs last month" icon={<TrendingUp className="w-5 h-5" />} color="bg-blue-500" />
                <StatCard title="Monthly Payroll" value={parseInt(totalSalary).toLocaleString()} icon={<Wallet className="w-5 h-5" />} color="bg-purple-500" />*/}
                <StatCard title="Payment Count" value={parseInt(payments.length)} icon={<Wallet className="w-5 h-5" />} color="bg-purple-500" />
                <StatCard title="Daily Gross Margin" value={parseInt(grossMargin?.toFixed(2)) + '%'}  icon={<Wallet className="w-5 h-5" />} color="bg-purple-500" />
                <StatCard title="Daily Net Profit" value={parseInt(netProfit).toLocaleString()} icon={<Wallet className="w-5 h-5" />} color="bg-purple-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Revenue vs Expenses Trend</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={pnlChart }>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                            <YAxis stroke="#94a3b8" fontSize={12} />
                            {/*<YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `₦${(v/1000000).toFixed(1)}M`} />*/}
                            <Tooltip formatter={(value) => value} />
                            <Area type="monotone" dataKey="revenue" stroke="#10B981" fill="#10B981" fillOpacity={0.1} strokeWidth={2} name="Revenue" />
                            <Area type="monotone" dataKey="expenses" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} strokeWidth={2} name="Expenses" />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Revenue by Department</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={drugRevenueChart}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                            <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `₦${(v/1000).toFixed(0)}K`} />
                            <Tooltip formatter={(value) => value} />
                            <Bar dataKey="revenue" fill="#1B6FAE" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Drug Remaining</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={drugRemainingChart}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} />
                            <YAxis type="number" stroke="#94a3b8" fontSize={12} />
                            <Tooltip formatter={(value) => `${value} units`} />
                            <Bar dataKey="stock" fill="#1B6FAE" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Drug Revenue vs Expenses Trend</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={drugPnlChart }>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                            <YAxis stroke="#94a3b8" fontSize={12}  />
                            <Tooltip formatter={(value) => value} />
                            <Area type="monotone" dataKey="revenue" stroke="#10B981" fill="#10B981" fillOpacity={0.1} strokeWidth={2} name="Revenue" />
                            <Area type="monotone" dataKey="expenses" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} strokeWidth={2} name="Expenses" />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Drug Remaining</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={drugSalesChart}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                            <YAxis stroke="#94a3b8" fontSize={12}  />
                            <Tooltip formatter={(value) => value} />
                            <Bar dataKey="no_of_sales" fill="#1B6FAE" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Drug Quantity Sold</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={drugQuantitySoldChart}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                            <YAxis stroke="#94a3b8" fontSize={12}  />
                            <Tooltip formatter={(value) => value} />
                            <Bar dataKey="quantity_sold" fill="#1B6FAE" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>
            <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Expense Breakdown</h3>
                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={expensesChart} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis type="number" stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `₦${(v/1000).toFixed(0)}K`} />
                        <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} width={100} />
                        <Tooltip formatter={(value) => formatCurrency(value)} />
                        <Bar dataKey="value" fill="#EF4444" radius={[0, 4, 4, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </Card>

        </div>
    );
};

export default OwnerPnl;
