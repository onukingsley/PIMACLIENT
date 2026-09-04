import React, {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { useBills, useDrugSales, usePurchases, useStaff } from '@/hooks/useData';
import { formatCurrency } from '@/lib/formatters';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

import { Button } from '@/components/ui/button';
import {
    Banknote,
    TrendingUp,
    TrendingDown,
    Wallet,
    ArrowRight,
    AlertCircle,
    Calendar,
    Search,
    Mail, Phone
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import {
    diagnosisStore,
    drugStore,
    labStore,
    paymentStore,
    salaryLeaveStore,
    UnitReportStore
} from "../../store/store.jsx";
import { DateRangePicker } from 'react-date-range';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { format } from 'date-fns';
import axiosClient from "../../service/axiosClient.js";
import SaleDetailPage from "../pharmacy/SalesDetais.jsx";
import PharmasistDrugSaleModal from "../../components/modals/PharmasistDrugSaleModal.jsx";

const AdminDrugSales = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredRequests, setFilteredRequests] = useState([]);
    const [selectedSale, setSelectedSale] = useState({});
    const [showDrugSales, setShowDrugSales] = useState(false);



    const {totalRevenue,totalConsultation,deptChart,totalDrugSale,totalExpenses,totalLabTest,totalSalary,pnlChart, payments,
        setPayment,setCreditPayment,setDebitPayment,setRate,setTotalRevenue,setTotalExpenses,setTotalSalary,setTotalConsultation,setTotalDrugSale,setTotalLabTest,setDeptChart,setPnlChart,drugPnlChart,labPnlChart,setTotalDrugExpenses,setLabPnlChart,setDrugPnlChart,setTotalLabExpenses,setGrossMargin,setNetProfit,totalDrugExpenses,totalLabExpenses,grossMargin,netProfit,expensesChart,setExpensesChart,setTotalEnrollment,totalEnrollment,drugRemainingChart,drugQuantitySoldChart,drugRevenueChart,drugSalesChart,setDrugRemainingChart,setDrugRevenueChart,setDrugQuantitySoldChart,setDrugSalesChart
    } = paymentStore()

    const {consultations} = diagnosisStore()

    const {setDrugRestockRequest,setDrugSale} = drugStore()
    const {setConsultations} = diagnosisStore()
    const {setLabTest} = labStore()
    const {setsalaryallowance} = salaryLeaveStore()
    const {setReport} = UnitReportStore()
    const [dateRange, setDateRange] = useState({
        startDate: new Date(),
        endDate: new Date(),
        key: 'selection',
    });

console.log(expensesChart)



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
    useEffect(()=>{
        if (searchQuery == ''){
            setFilteredRequests(null)
        }
    },[searchQuery])

    const handleSearchPayment = ()=>{
        axiosClient.get(`/getDrugSales?name=${searchQuery}`)
            .then(({data})=>{
                setFilteredRequests(data.data)
               console.log(data.data)

            }).catch(e => alert(e))
    }

    const handleApply = () => {
        const payload = {
            start_date: format(dateRange.startDate, 'yyyy-MM-dd'),
            end_date: format(dateRange.endDate, 'yyyy-MM-dd'),
        };

        console.log(payload)

        axiosClient.get(`/getAdminOverview?start_date=${payload.start_date}&end_date=${payload.end_date}`
        )
            .then(({data})=>{
                setRate(data.data.hospitalRates)
                setsalaryallowance(data.data.salary)
                setPayment(data.data.payments)
                setDrugSale(data.data.drugSales)
                setLabTest(data.data.labTests)
                setCreditPayment(data.data.revenue)
                setDebitPayment(data.data.expenses)
                setReport(data.data.unitReport)
                setTotalRevenue(data.data.totalRevenue)
                setTotalExpenses(data.data.totalExpenses)
                setDrugRestockRequest(data.data.stockRequest)
                setPnlChart(data.data.pnlChart)
                setDeptChart(data.data.deptChart)
                setConsultations(data.data.consultations)
                setTotalLabTest(data.data.totalLabTest)
                setTotalDrugSale(data.data.totalDrugSale)
                setTotalConsultation(data.data.totalConsultation)
                setTotalSalary(data.data.totalSalary)
                setLabPnlChart(data.data.labPnlChart)
                setDrugPnlChart(data.data.drugPnlChart)
                setNetProfit(data.data.netProfit)
                setTotalLabExpenses(data.data.totalLabExpense)
                setTotalDrugExpenses(data.data.totalDrugExpense)
                setGrossMargin(data.data.grossMargin)
                setExpensesChart(data.data.expensesChart)
                setTotalEnrollment(data.data.totalEnrollment)
                setDrugRevenueChart(Object.values(data?.data?.drugRevenueChart)),
                setDrugSalesChart(Object.values(data?.data?.drugSalesChart)),
                setDrugQuantitySoldChart(Object.values(data?.data?.drugQuantitySoldChart)),
                setDrugRemainingChart(Object.values(data?.data?.drugRemainingChart))
                console.log(Object.values(data?.data?.drugRemainingChart))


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
                setRate(data.data.hospitalRates)
                setsalaryallowance(data.data.salary)
                setPayment(data.data.payments)
                setDrugSale(data.data.drugSales)
                setLabTest(data.data.labTests)
                setCreditPayment(data.data.revenue)
                setDebitPayment(data.data.expenses)
                setReport(data.data.unitReport)
                setTotalRevenue(data.data.totalRevenue)
                setTotalExpenses(data.data.totalExpenses)
                setDrugRestockRequest(data.data.stockRequest)
                setPnlChart(data.data.pnlChart)
                setDeptChart(data.data.deptChart)
                setConsultations(data.data.consultations)
                setTotalLabTest(data.data.totalLabTest)
                setTotalDrugSale(data.data.totalDrugSale)
                setTotalConsultation(data.data.totalConsultation)
                setTotalSalary(data.data.totalSalary)
                setLabPnlChart(data.data.labPnlChart)
                setDrugPnlChart(data.data.drugPnlChart)
                setNetProfit(data.data.netProfit)
                setTotalLabExpenses(data.data.totalLabExpense)
                setTotalDrugExpenses(data.data.totalDrugExpense)
                setGrossMargin(data.data.grossMargin)
                setExpensesChart(data.data.expensesChart)
                setTotalEnrollment(data.data.totalEnrollment),
                setDrugRevenueChart(Object.values(data.data.drugRevenueChart)),
                setDrugSalesChart(Object.values(data.data.drugSalesChart)),
                setDrugQuantitySoldChart(Object.values(data.data.drugQuantitySoldChart)),
                setDrugRemainingChart(Object.values(data.data.drugRemainingChart))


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
            <PageHeader title="Drug Sale Dashboard" subtitle="Drug sale, quantity and revenue analytics" actions={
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
                <StatCard title="Drug Sales Revenue" value={parseInt(totalDrugSale).toLocaleString()} change={8.2} changeLabel="vs last month" icon={<TrendingUp className="w-5 h-5" />} color="bg-blue-500" />
                <StatCard title="Drug Expenses" value={parseInt(totalDrugExpenses).toLocaleString()} change={8.2} changeLabel="vs last month" icon={<TrendingUp className="w-5 h-5" />} color="bg-blue-500" />
                </div>


           {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Revenue vs Expenses Trend</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={pnlChart }>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                            <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `₦${(v/1000000).toFixed(1)}M`} />
                            <Tooltip formatter={(value) => value} />
                            <Area type="monotone" dataKey="revenue" stroke="#10B981" fill="#10B981" fillOpacity={0.1} strokeWidth={2} name="Revenue" />
                            <Area type="monotone" dataKey="expenses" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} strokeWidth={2} name="Expenses" />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Revenue by Department</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={deptChart}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="dept" stroke="#94a3b8" fontSize={11} />
                            <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `₦${(v/1000).toFixed(0)}K`} />
                            <Tooltip formatter={(value) => value} />
                            <Bar dataKey="amount" fill="#1B6FAE" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Lab Revenue vs Expenses Trend</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={labPnlChart }>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                            <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `₦${(v/1000000).toFixed(1)}M`} />
                            <Tooltip formatter={(value) => value} />
                            <Area type="monotone" dataKey="revenue" stroke="#10B981" fill="#10B981" fillOpacity={0.1} strokeWidth={2} name="Revenue" />
                            <Area type="monotone" dataKey="expenses" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} strokeWidth={2} name="Expenses" />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Drug Revenue vs Expenses Trend</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={drugPnlChart }>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                            <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `₦${(v/1000000).toFixed(1)}M`} />
                            <Tooltip formatter={(value) => value} />
                            <Area type="monotone" dataKey="revenue" stroke="#10B981" fill="#10B981" fillOpacity={0.1} strokeWidth={2} name="Revenue" />
                            <Area type="monotone" dataKey="expenses" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} strokeWidth={2} name="Expenses" />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>
            </div>*/}

            <div className="flex-1 flex gap-x-2 relative">
                <Input
                    placeholder="Search by drug name, ID, or requester..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="pl-10"
                />
                <Button variant={'ghost'} onClick={()=>{handleSearchPayment()}}> <Search className=" w-4 h-4 text-muted-foreground" /></Button>

            </div>

            {filteredRequests && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredRequests[0]?.sales?.length >0 && filteredRequests[0]?.sales?.map(s => {
                        /* const allowances = s.allowances.reduce((a, all) => a + all.amount, 0);
                         const netPay = s.salary + allowances;*/

                        return (
                            <Card key={s.id} className="p-5 hover:shadow-md transition-all" onClick={()=>{setSelectedSale(s); setShowDrugSales(true)}}>
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg flex-shrink-0">
                                        {filteredRequests[0]?.name[0]}{filteredRequests[0]?.name[1]}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold truncate">Sales ID: {s?.id}</h4>
                                        <p className="text-xs text-muted-foreground">{s?.patient?.user?.name}</p>
                                        <p className="text-xs text-muted-foreground">{s?.patient?.user?.regID}</p>

                                        <div className='flex items-center space-x-1'>
                                            <span className='font-bold text-sm text-black text-center'>Doctor: </span>
                                            <span className="text-xs text-muted-foreground text-center "> {s?.doctor?.user?.name || "N/A"}</span>

                                        </div>


                                        <div className="flex gap-2 mt-2">
                                            <div className='flex items-center space-x-1'>
                                                <span className='font-bold text-sm text-black text-center'>Pharmasist: </span>
                                                <span className="text-xs text-muted-foreground text-center "> {s?.pharmasist?.user?.name || "N/A"}</span>

                                            </div>                                            {/*<Badge variant="outline" className="text-xs capitalize">{s?.doctor?.user?.name}</Badge>*/}
                                            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium border ${s?.delivery_status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{s?.delivery_status}</span>
                                            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium border ${s?.payment_status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{s?.payment_status}</span>
                                        </div>
                                        <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                                            <p className="flex items-center gap-1"><Mail className="w-3 h-3" />{s?.total_amount}</p>
                                            {/*<p className="flex items-center gap-1"><Phone className="w-3 h-3" />{s?.user?.phone_no}</p>
                                            <p>Dept: {s?.user?.user_role}</p>
*/}
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        );
                    })}
                </div>

            )}

            <div>
                <h3 className="text-lg font-semibold mt-10 mb-3">Drug Stock Summary</h3>


               <div className='flex space-y-4 flex-col'>
                   <Card className="p-6">
                       <h3 className="text-lg font-semibold mb-4">Drug Sales</h3>
                       <ResponsiveContainer width="100%" height={250}>
                           <BarChart data={drugSalesChart} layout="vertical">
                               <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                               <XAxis type="number" stroke="#94a3b8" dataKey="no_of_sales" fontSize={11}  />
                               <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} width={100} />
                               <Tooltip formatter={(value) => formatCurrency(value)} />
                               <Bar dataKey="no_of_sales" fill="#EF4444" radius={[0, 4, 4, 0]} />
                           </BarChart>
                       </ResponsiveContainer>
                   </Card>

                   <Card className="p-6">
                       <h3 className="text-lg font-semibold mb-4">Drug Revenue Breakdown</h3>
                       <ResponsiveContainer width="100%" height={250}>
                           <BarChart data={drugRevenueChart} layout="vertical">
                               <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                               <XAxis type="number" stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `₦${(v/1000).toFixed(0)}K`} />
                               <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} width={100} />
                               <Tooltip formatter={(value) => formatCurrency(value)} />
                               <Bar dataKey="revenue" fill="#EF4444" radius={[0, 4, 4, 0]} />
                           </BarChart>
                       </ResponsiveContainer>
                   </Card>
                   <Card className="p-6">
                       <h3 className="text-lg font-semibold mb-4">Drug Stock Breakdown</h3>
                       <ResponsiveContainer width="100%" height={250}>
                           <BarChart data={drugRemainingChart} layout="vertical">
                               <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                               <XAxis type="number" stroke="#94a3b8" fontSize={11}  />
                               <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} width={100} />
                               <Tooltip formatter={(value) => formatCurrency(value)} />
                               <Bar dataKey="stock" fill="#EF4444" radius={[0, 4, 4, 0]} />
                           </BarChart>
                       </ResponsiveContainer>
                   </Card>
                   <Card className="p-6">
                       <h3 className="text-lg font-semibold mb-4">Drug Quantity Sold</h3>
                       <ResponsiveContainer width="100%" height={250}>
                           <BarChart data={drugQuantitySoldChart} layout="vertical">
                               <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                               <XAxis type="number" stroke="#94a3b8" fontSize={11}  />
                               <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} width={100} />
                               <Tooltip formatter={(value) => formatCurrency(value)} />
                               <Bar dataKey="quantity_sold" fill="#EF4444" radius={[0, 4, 4, 0]} />
                           </BarChart>
                       </ResponsiveContainer>
                   </Card>
               </div>
            </div>

            <PharmasistDrugSaleModal onOpenChange={setShowDrugSales} open={showDrugSales} saleSelect={selectedSale} saleId={selectedSale.id} />



        </div>
    );
};

export default AdminDrugSales;
