import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, formatDate } from '@/lib/formatters';
import PageHeader from '@/components/common/PageHeader';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Search,
    Package,
    AlertTriangle,
    Pill,
    Hourglass,
    Plus,
    Eye,
    CheckCircle,
    XCircle,
    Clock,
    Calendar,
    User,
    FileText,
    MessageSquare,
    Filter,
    ArrowUpDown,
    Download,
    Printer,
    RefreshCw, HandHeart, NotebookPen, EditIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import {
    adminUserManagement, diagnosisStore,
    drugStore,
    labStore,
    paymentStore, salaryLeaveStore,
    UnitReportStore,
    userStore
} from '../../store/store.jsx';
import axiosClient from '../../service/axiosClient.js';
import PaymentDetailModal from "../../components/modals/PaymentDetails.jsx";
import PaymentEditModal from "../../components/modals/PaymentEditModal.jsx";
import {format} from "date-fns";
import {DateRangePicker} from "react-date-range";
import StaffDetailModal from "../../components/modals/StaffDetailModal.jsx";
import BranchDetailsModal from "../../components/modals/BranchDetailsModal.jsx";

const OwnerPharmacy = () => {
    const navigate = useNavigate();

    const {setPendingPayment, setConsultationRate,setEnrollmentRate,setLabTestRate,setDrugQuantitySoldChart,setDrugRemainingChart,setDrugRevenueChart,setDrugSalesChart,setLabTestCount,setLabTestRevenue,
        totalRevenue,totalConsultation,deptChart,totalDrugSale,totalExpenses,totalLabTest,totalSalary,pnlChart, payments,
        setPayment,drugRevenueChart,drugQuantitySoldChart,drugRemainingChart,drugSalesChart,setCreditPayment,setDebitPayment,setRate,setTotalRevenue,setTotalExpenses,setTotalSalary,setTotalConsultation,setTotalDrugSale,setTotalLabTest,setDeptChart,setPnlChart,drugPnlChart,labPnlChart,setTotalDrugExpenses,setLabPnlChart,setDrugPnlChart,setTotalLabExpenses,setGrossMargin,setNetProfit,totalDrugExpenses,totalLabExpenses,grossMargin,netProfit,expensesChart,setExpensesChart,setTotalEnrollment,totalEnrollment
    } = paymentStore()

    const { pharmacy } = userStore();
    const {setLabStock,setLabRestockRequest,setLabTest,setLabLowStock,setLabPendingStock,setMyLabRestockRequest,setPendingLabRestockRequest,setAllLabTest,setLabOutOfStock} = labStore()
    const {setReport} = UnitReportStore()
    const {setUsers,setPatient,setStaff,setDailyPatient,setTotalPatient,setnoOfStaff,setApprovedAndPendingStockRequest,setTotalPaidAndUnpaidConsultation,setTotalPaidAndUnpaidDrugSale,setTotalPaidAndUnpaidLabTest,setPendingAndApprovedDrugStock,setApprovedAndPendingLabStockRequest,setApprovedAndPendingLabStock, setPatients,setLabScientists,setClerks,setAccountants,setDoctors,setNurses,setPharmasists,setSalesPerson,setManager,setAdmins,users} = adminUserManagement()
    const {setAwaitingConsultation,setConsultations, setDailyConsultation, setPendingConsultation, setDiagnosisReport, setDoctorsDiagnosis,setInwardDiagnosis,setOutPatientDiagnosis,setTotalDailyConsultation,setTotalPendingConsultation} = diagnosisStore()
    const {setAvailableDrugs,setDruugs,setAllDrugSale,setDailyDrugSale,setDrugSale,setExpiredDrug,setAlmostExpired,setMyDrugRestockRequest,setPendingDrugRestockRequest,setDrugRestockRequest,setPendingDrugs,setLowStock,setOutOfStock,setGroupedDrugBatch} = drugStore()
    const {setLeaveApplication,setsalaryallowance,setPendingLeaveApplication,setApprovedLeaveApplication,setDeniedLeaveApplication} = salaryLeaveStore()



    const { drugs,pendingDrugs } = drugStore();
    const { labStock,labPendingStock } = labStore();
    const { creditPayments,debitPayments } = paymentStore();
    const { pendingLabStock,approvedLabStock,pendingLabStockRequest,approvedLabStockRequest } = adminUserManagement();
    const [requests, setRequests] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState('branch');
    const [showAddDialog, setShowAddDialog] = useState(false);
    const [showDetailDialog, setShowDetailDialog] = useState(false);
    const [showEditLabStock, setShowEditLabStock] = useState(false);
    const [showApprovalDialog, setShowApprovalDialog] = useState(false);
    const [showRestockDialog, setShowRestockDialog] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [selectedLabStock, setSelectedLabStock] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [filteredRequests, setFilteredRequests] = useState([]);

    const [showStaffModal, setShowStaffModal] = useState(false);
    const [showBranchModal, setShowBranchModal] = useState(false);
    const [selectedStaff, setSelectedStaff] = useState(null);
    const [selectedBranch, setSelectedBranch] = useState(null);

    const [isOpen, setIsOpen] = useState(false);
    const [dateRange, setDateRange] = useState({
        startDate: new Date(),
        endDate: new Date(),
        key: 'selection',
    });


    const getDisplayText = () => {
        if (!dateRange) return 'Select date range';
        const start = format(dateRange.startDate, 'MMM dd, yyyy');
        const end = format(dateRange.endDate, 'MMM dd, yyyy');
        if (start === end) return start;
        return `${start} - ${end}`;
    };




    const handleApply = () => {
        const payload = {
            start_date: format(dateRange.startDate, 'yyyy-MM-dd'),
            end_date: format(dateRange.endDate, 'yyyy-MM-dd'),
        };

        console.log(payload)

        axiosClient.get(`/getAdminOverview?start_date=${payload.start_date}&end_date=${payload.end_date}`
        )
            .then(({data})=>{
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
                setCreditPayment(Object.values(data.data.revenue))
                setTotalExpenses(data.data.totalExpenses)
                setDebitPayment(Object.values(data.data.expenses))

                setDrugSalesChart(data.data.drugSalesChart)
                setDrugRevenueChart(data.data.drugRevenueChart)
                setDrugRemainingChart(data.data.drugRemainingChart)
                setDrugQuantitySoldChart(data.data.drugQuantitySoldChart)

                setDrugPnlChart(data.data.drugPnlAreaChart)
                setPnlChart(data.data.pnlAreaChart)
                setPayment(data.data.payment)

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
                setCreditPayment(Object.values(data.data.revenue))
                setTotalExpenses(data.data.totalExpenses)
                setDebitPayment(Object.values(data.data.expenses))

                setDrugSalesChart(data.data.drugSalesChart)
                setDrugRevenueChart(data.data.drugRevenueChart)
                setDrugRemainingChart(data.data.drugRemainingChart)
                setDrugQuantitySoldChart(data.data.drugQuantitySoldChart)

                setDrugPnlChart(data.data.drugPnlAreaChart)
                setPnlChart(data.data.pnlAreaChart)
                setPayment(data.data.payment)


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


    console.log(payments)

    // Form state for new request
    const [formData, setFormData] = useState({
        drug_id: '',
        quantity: '',
        reason: '',
        priority: 'normal',
        notes: '',
    });

    // Fetch requests


    // Filter requests
    let displayedRequests = payments
    if (filter === 'branch') displayedRequests = pharmacy?.branch;
    else if (filter === 'users') displayedRequests = pharmacy?.users;


    useEffect(()=>{

        if (filter === 'branch'){
            pharmacy?.branch?.length >0 ? setFilteredRequests(pharmacy.branch): setFilteredRequests([])

        }else if (filter === 'users'){
            users?.length >0 ? setFilteredRequests(users): setFilteredRequests([])

        }
        setIsLoading(false)
    },[filter,pharmacy,users])

    useEffect(()=>{
        if (searchQuery === '' && filter == 'branch'){
            setFilteredRequests(pharmacy?.branch)}
        else if (filter == 'branch'){
            const filter =  pharmacy?.branch?.filter((items)=> {
                return items.branch_name.toLowerCase().includes(searchQuery.toLowerCase())
            })
            setFilteredRequests(filter)
        }

        if (searchQuery === '' && filter == 'users'){
            setFilteredRequests(users)}
        else if (filter == 'users'){
            const filter =  users.filter((items)=> {
                return items.regID.toLowerCase().includes(searchQuery.toLowerCase()) || items.name.toLowerCase().includes(searchQuery.toLowerCase())
            })
            console.log(users)
            setFilteredRequests(filter)
        }






    },[searchQuery])


    /*  if (filter === 'pending') {
          displayedRequests = requests.filter(r => r.status === 'pending');
      } else if (filter === 'approved') {
          displayedRequests = requests.filter(r => r.status === 'approved');
      } else if (filter === 'rejected') {
          displayedRequests = requests.filter(r => r.status === 'rejected');
      } else if (filter === 'my') {
          // Filter by current user
          displayedRequests = requests.filter(r => r.requested_by === 'current_user_id');
      }
*/



    /*const filteredRequests = searchQuery
        ? displayedRequests.filter(r =>
            r.name?.toLowerCase().includes(searchQuery.toLowerCase()) /!*||
            r.drug?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.id?.toString().includes(searchQuery) ||
            r.requested_by_name?.toLowerCase().includes(searchQuery.toLowerCase())*!/
        )
        : displayedRequests;*/



    const handleSearchPayment = ()=>{
        axiosClient.get(`/getAdminPayment?detail=${searchQuery}`)
            .then(({data})=>{
                if (data.data.payments !== null ){
                    setFilteredRequests([data.data.payments])
                    console.log(data.data.payments)
                }

            }).catch(e => alert(e))
    }

    // Status configurations
    const getStatusConfig = (status) => {
        const configs = {
            pending: {
                label: 'Pending',
                color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
                icon: <Clock className="w-4 h-4" />,
            },
            approved: {
                label: 'Approved',
                color: 'bg-green-100 text-green-700 border-green-200',
                icon: <CheckCircle className="w-4 h-4" />,
            },
            rejected: {
                label: 'Rejected',
                color: 'bg-red-100 text-red-700 border-red-200',
                icon: <XCircle className="w-4 h-4" />,
            },
            completed: {
                label: 'Completed',
                color: 'bg-blue-100 text-blue-700 border-blue-200',
                icon: <CheckCircle className="w-4 h-4" />,
            },
            debit: {
                label: 'Debit',
                color: 'bg-red-100 text-red-700 border-red-200',
                icon: <XCircle className="w-4 h-4" />,
            },
            credit: {
                label: 'Credit',
                color: 'bg-green-100 text-green-700 border-green-200',
                icon: <CheckCircle className="w-4 h-4" />,
            }


        };
        return configs[status] || configs.pending;
    };

    const getPriorityConfig = (priority) => {
        const configs = {
            urgent: { label: 'Urgent', color: 'bg-red-100 text-red-700 border-red-200' },
            high: { label: 'High', color: 'bg-orange-100 text-orange-700 border-orange-200' },
            normal: { label: 'Normal', color: 'bg-blue-100 text-blue-700 border-blue-200' },
            low: { label: 'Low', color: 'bg-gray-100 text-gray-700 border-gray-200' },
        };
        return configs[priority] || configs.normal;
    };

    // Handle form submission
    const handleSubmitRequest = async () => {
        if (!formData.name || !formData.quantity) {
            toast.error('Please select a drug and specify quantity');
            return;
        }




        setIsSubmitting(true);
        try {
            const payload = {
                name: formData.name,
                quantity: parseInt(formData.quantity),
                description: formData.description,

                notes: formData.notes,
            };

            axiosClient.post('/addLabStockRequest', payload)
                .then(({data})=>{
                    toast.success('Drug request submitted successfully');
                    setShowAddDialog(false);
                    alert(data.message)
                    resetForm();

                })
                .catch(e=>alert(e))

        } catch (error) {
            console.error('Error submitting request:', error);
            toast.error(error.response?.data?.message || 'Failed to submit request');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDrugEdit = ()=>{

        setIsSubmitting(true);
        try {
            const payload = {
                drugStock_id: selectedRequest.id,
                quantity: parseInt(formData.quantity),
                notes: formData.notes,
                title: formData.title,

            };




            axiosClient.post('/updateLabStock', formData)
                .then(({data})=>{
                    toast.success('Drug successfully was Updated successfully');
                    setShowAddDialog(false);
                    //updateDrugRestockRequest(data.data)
                    alert(data.message)
                    setFormData({})
                    setShowEditLabStock(false)
                })
                .catch(e=> {
                    alert(e)
                    setFormData({})
                })

        } catch (error) {
            console.error('Error submitting request:', error);
            toast.error(error.response?.data?.message || 'Failed to submit request');
        } finally {
            setIsSubmitting(false);
        }
    }

    const handleLabStockApproval = ()=>{
        setIsSubmitting(true);
        try {





            axiosClient.post('/approveLabStock', formData)
                .then(({data})=>{
                    toast.success('Lab Item successfully was Updated successfully');
                    setShowAddDialog(false);
                    //updateDrugRestockRequest(data.data)
                    alert(data.message)
                    setShowApprovalDialog(false)
                    setFormData({})
                })
                .catch(e=> {
                    alert(e)
                    setFormData({})
                })

        } catch (error) {
            console.error('Error submitting request:', error);
            toast.error(error.response?.data?.message || 'Failed to submit request');
        } finally {
            setIsSubmitting(false);
        }
    }

    const handleViewStaff = (staff) => {
        setSelectedStaff(staff);
        setShowStaffModal(true);
    };

    const handleViewBranch = (branch) => {
        setSelectedBranch(branch);
        setShowBranchModal(true);
    };


    const handleRequest = async () => {
        if (!formData.quantity) {
            toast.error('Please select a drug and specify quantity');
            return;
        }




        setIsSubmitting(true);
        try {
            const payload = {
                drugStock_id: selectedRequest.id,
                quantity: parseInt(formData.quantity),
                notes: formData.notes,
                title: formData.title,

            };
            console.log(formData)


            axiosClient.post('/updateRestockRequest', formData)
                .then(({data})=>{
                    toast.success('Drug restock submitted successfully');
                    setShowAddDialog(false);

                    alert(data.message)
                    setShowRestockDialog(false)
                    setFormData({})
                })
                .catch(e=> {
                    alert(e)
                    setFormData({})
                })

        } catch (error) {
            console.error('Error submitting request:', error);
            toast.error(error.response?.data?.message || 'Failed to submit request');
        } finally {
            setIsSubmitting(false);
        }
    };


    const resetForm = () => {
        setFormData({
            drug_id: '',
            quantity: '',
            reason: '',
            priority: 'normal',
            notes: '',
        });
    };

    // Handle status update
    const handleStatusUpdate = async (requestId, status) => {
        try {
            await axiosClient.put(`/api/drug-requests/${requestId}/status`, { status });
            toast.success(`Request ${status} successfully`);

            setShowDetailDialog(false);
        } catch (error) {
            console.error('Error updating status:', error);
            toast.error('Failed to update status');
        }
    };

    // Handle print
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <PageHeader
                title="Pharmacy"
                subtitle="View Pharmacy Branches and Users"
                breadcrumb={[
                    { label: 'Dashboard', path: '/pharmacy' },
                    { label: 'Pharmacy' }
                ]}
                actions={
                    <div className="flex items-center gap-2 flex-wrap">
                        <div>
                           {/* <Button
                                variant="outline"
                                className="w-full justify-start text-left font-normal"
                                onClick={() => setIsOpen(!isOpen)}
                            >
                                <Calendar className="mr-2 h-4 w-4" />
                                <span>{getDisplayText()}</span>
                            </Button>*/}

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
                        </div>
                        {/*<Button variant="outline" size="sm" onClick={handleClear}>
                            <RefreshCw className="w-4 h-4 mr-1" />
                            Refresh
                        </Button>*/}
                        <Button size="sm" onClick={()=>{navigate('/admin/staffEnrollment')}}>
                            <Plus className="w-4 h-4 mr-1" />
                            Add Staff
                        </Button>
                        <Button variant="outline" size="sm" onClick={handlePrint}>
                            <Printer className="w-4 h-4 mr-1" />
                            Print
                        </Button>
                        <Button size="sm" onClick={()=>{navigate('/admin/addBranch')}}>
                            <Plus className="w-4 h-4 mr-1" />
                            Add Branch
                        </Button>
                    </div>
                }
            />

            <StaffDetailModal
                open={showStaffModal}
                onOpenChange={setShowStaffModal}
                staffId={selectedStaff?.id}
                staffData={selectedStaff}
            />

            <BranchDetailsModal
                open={showBranchModal}
                onOpenChange={setShowBranchModal}
                branchId={selectedBranch?.id}
                branchSelect={selectedBranch}

            />

            {/* Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <Card
                    className="p-4 flex items-center gap-4 cursor-pointer hover:shadow-md transition-all"
                    onClick={() => setFilter('all')}
                >
                    {/*<div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">*/}
                    {/*    <Package className="w-6 h-6 text-blue-600" />*/}
                    {/*</div>*/}
                    <div className={'flex justify-center items-center flex-col gap-y-7'}>
                        <p className="text-2xl font-bold">{pharmacy?.pharmacy_name}</p>
                        <p className="text-sm text-muted-foreground">pharmacy</p>
                    </div>
                </Card>
                <Card
                    className="p-4 flex items-center gap-4 cursor-pointer hover:shadow-md transition-all"
                    onClick={() => setFilter('pending')}
                >
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className={'flex justify-center items-center flex-col'}>
                        <p className="text-2xl font-bold">{pharmacy?.plan?.plan_name|| 0}</p>
                        <p className="text-sm text-muted-foreground">Plan name</p>
                    </div>
                </Card>
                <Card
                    className="p-4 flex items-center gap-4 cursor-pointer hover:shadow-md transition-all"
                    onClick={() => setFilter('pendingRequest')}
                >
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className={'flex justify-center items-center flex-col'}>
                        <p className="text-2xl font-bold">{users?.length}</p>
                        <p className="text-sm text-muted-foreground">No of users</p>
                    </div>
                </Card>
                <Card
                    className="p-4 flex items-center gap-4 cursor-pointer hover:shadow-md transition-all"
                    onClick={() => setFilter('restockRequest')}
                >
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className={'flex justify-center items-center flex-col'}>
                        <p className="text-2xl font-bold">{pharmacy?.branch?.length}</p>
                        <p className="text-sm text-muted-foreground">No of Branch</p>
                    </div>
                </Card>
                <Card
                    className="p-4 flex items-center gap-4 cursor-pointer hover:shadow-md transition-all"
                    onClick={() => setFilter('restockRequest')}
                >
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className={'flex justify-center items-center flex-col'}>
                        <p className="text-2xl font-bold">{parseInt(pharmacy?.subscription_amount).toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Sub amount</p>
                    </div>
                </Card>
                {/* <Card
                    className="p-4 flex items-center gap-4 cursor-pointer hover:shadow-md transition-all"
                    onClick={() => setFilter('pending')}
                >
                    <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center">
                        <Hourglass className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-yellow-600">
                            {requests.filter(r => r.status === 'pending').length}
                        </p>
                        <p className="text-sm text-muted-foreground">Pending</p>
                    </div>
                </Card>
                <Card
                    className="p-4 flex items-center gap-4 cursor-pointer hover:shadow-md transition-all"
                    onClick={() => setFilter('approved')}
                >
                    <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-green-600">
                            {requests.filter(r => r.status === 'approved').length}
                        </p>
                        <p className="text-sm text-muted-foreground">Approved</p>
                    </div>
                </Card>
                <Card
                    className="p-4 flex items-center gap-4 cursor-pointer hover:shadow-md transition-all"
                    onClick={() => setFilter('rejected')}
                >
                    <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
                        <XCircle className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-red-600">
                            {requests.filter(r => r.status === 'rejected').length}
                        </p>
                        <p className="text-sm text-muted-foreground">Rejected</p>
                    </div>
                </Card>*/}
            </div>

            {/* Filters & Search */}
            <Card className="p-4">
                <div className="flex gap-2 mb-4">
                    {['branch', 'users'].map(f => (
                        <Button key={f} variant={filter === f ? 'default' : 'outline'} size="sm" onClick={() => setFilter(f)}>
                            {f === 'users' ? 'Users' :  'Branch'}
                        </Button>
                    ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 flex gap-x-2 relative">
                        <Input
                            placeholder="Search by User name, ID, or requester..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                        <Button variant={'ghost'} onClick={()=>{handleSearchPayment()}}> <Search className=" w-4 h-4 text-muted-foreground" /></Button>

                    </div>
                    {/* <div className="flex gap-2 overflow-x-auto pb-1">
                        {['all', 'pending', 'approved', 'rejected'].map(f => (
                            <Button
                                key={f}
                                variant={filter === f ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setFilter(f)}
                                className="whitespace-nowrap"
                            >
                                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                            </Button>
                        ))}
                    </div>*/}
                </div>
            </Card>

            {/* Requests Table */}
            <Card className="p-4">
                {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="text-center">
                            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
                            <p className="text-muted-foreground">Loading requests...</p>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-muted">
                                {filter == 'branch' ?  <tr>
                                    <th className="text-left p-3 font-medium">ID</th>
                                    <th className="text-left p-3 font-medium">Branch Name</th>
                                    <th className="text-left p-3 font-medium">Address</th>
                                    <th className="text-left p-3 font-medium">Phone No</th>
                                    <th className="text-left p-3 font-medium">Users</th>
                                    <th className="text-left p-3 font-medium">Action</th>

                                    {/*  {(filter == 'revenue' || filter == 'expenses') && (
                                        <th className="text-left p-3 font-medium">Restock</th>
                                    )}*/}
                                </tr> :
                                    <tr>
                                        <th className="text-left p-3 font-medium">ID</th>
                                        <th className="text-left p-3 font-medium">Name</th>
                                        <th className="text-left p-3 font-medium">user_role</th>
                                        <th className="text-left p-3 font-medium">Phone No</th>
                                        <th className="text-left p-3 font-medium">Branch</th>
                                        <th className="text-left p-3 font-medium">Action</th>

                                        {/*  {(filter == 'revenue' || filter == 'expenses') && (
                                        <th className="text-left p-3 font-medium">Restock</th>
                                    )}*/}
                                    </tr>
                                }

                                </thead>

                                {filter == 'branch' ?
                                    <tbody>
                                    {filteredRequests && filteredRequests?.map(request => {
                                        const statusConfig = getStatusConfig(request.status);
                                        const completion_StatusConfig = getStatusConfig(request.completion_status);
                                        const priorityConfig = getPriorityConfig(request.priority);                                        return (
                                            <tr
                                                key={request.id}
                                                className="border-b hover:bg-muted/50 transition-colors cursor-pointer"
                                                onClick={() => {
                                                    console.log(request)
                                                    handleViewBranch(request)
                                                }}
                                            >
                                                <td className="p-3 font-mono font-medium">#{request.id}</td>
                                                <td className="p-3 font-medium">
                                                    {request.branch_name || 'N/A'}
                                                </td>

                                                <td className="p-3">
                                                    <div className="flex items-center gap-2">
                                                        <User className="w-3 h-3 text-muted-foreground" />
                                                        {request.address || 'Unknown'}
                                                    </div>
                                                </td>
                                               {/* <td className="p-3">{request.payment_type}</td>*/}
                                                <td className="p-3">
                                                    <div className="flex items-center gap-2">
                                                        <User className="w-3 h-3 text-muted-foreground" />
                                                        {request.phone_no || 'Unknown'}
                                                    </div>
                                                </td>
                                                <td className="p-3">
                                                    <div className="flex items-center gap-2">
                                                        <User className="w-3 h-3 text-muted-foreground" />
                                                        {request?.user?.length}
                                                    </div>
                                                </td>


                                              {/*  <td className="p-3 text-muted-foreground">
                                                    {formatDate(request.created_at)}
                                                </td>
*/}
                                                <td className="p-3">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedLabStock(request);
                                                            setShowDetailDialog(true);
                                                        }}
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </Button>
                                                    {(filter == 'pending') ? (
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setSelectedLabStock(request);
                                                                    setShowApprovalDialog(true);
                                                                    setFormData(request)

                                                                }}
                                                            >
                                                                <EditIcon className="w-4 h-4" />
                                                            </Button>
                                                        )
                                                        :(
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setSelectedLabStock(request);
                                                                    setShowEditLabStock(true);
                                                                    setFormData(request)

                                                                }}
                                                            >
                                                                <EditIcon className="w-4 h-4" />
                                                            </Button>
                                                        )
                                                    }

                                                </td>

                                            </tr>
                                        );
                                    })}
                                    </tbody> :

                                    <tbody>
                                    {filteredRequests && filteredRequests?.map(request => {
                                        const statusConfig = getStatusConfig(request.status);
                                        const completion_StatusConfig = getStatusConfig(request.completion_status);
                                        const priorityConfig = getPriorityConfig(request.priority);
                                        console.log(request)
                                        return (
                                            <tr
                                                key={request.id}
                                                className="border-b hover:bg-muted/50 transition-colors cursor-pointer"
                                                onClick={() => {
                                                    handleViewStaff(request)
                                                }}
                                            >
                                                <td className="p-3 font-mono font-medium">#{request.id}</td>
                                                <td className="p-3 font-medium">
                                                    {request.name || 'N/A'}
                                                </td>

                                                <td className="p-3">
                                                    <div className="flex items-center gap-2">
                                                        <User className="w-3 h-3 text-muted-foreground" />
                                                        {request.user_role || 'Unknown'}
                                                    </div>
                                                </td>

                                                <td className="p-3">
                                                    <div className="flex items-center gap-2">
                                                        <User className="w-3 h-3 text-muted-foreground" />
                                                        {request.phone_no || 'Unknown'}
                                                    </div>
                                                </td>
                                                <td className="p-3">
                                                    <div className="flex items-center gap-2">
                                                        <User className="w-3 h-3 text-muted-foreground" />
                                                        {request?.branch?.branch_name || 'Unknown'}
                                                    </div>
                                                </td>


                                              {/*  <td className="p-3 text-muted-foreground">
                                                    {formatDate(request.created_at)}
                                                </td>*/}

                                                <td className="p-3">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedLabStock(request);
                                                            setShowDetailDialog(true);
                                                        }}
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </Button>
                                                    {(filter == 'pending') ? (
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setSelectedLabStock(request);
                                                                    setShowApprovalDialog(true);
                                                                    setFormData(request)

                                                                }}
                                                            >
                                                                <EditIcon className="w-4 h-4" />
                                                            </Button>
                                                        )
                                                        :(
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setSelectedLabStock(request);
                                                                    setShowEditLabStock(true);
                                                                    setFormData(request)

                                                                }}
                                                            >
                                                                <EditIcon className="w-4 h-4" />
                                                            </Button>
                                                        )
                                                    }

                                                </td>

                                            </tr>
                                        );
                                    })}
                                    </tbody>
                                }






                                {/* <tbody>
                                {filteredRequests.length > 0 ? (
                                    filteredRequests.map((request) => {
                                        console.log(request)
                                        const statusConfig = getStatusConfig(request.status);
                                        const priorityConfig = getPriorityConfig(request.priority);
                                        return (
                                            <tr
                                                key={request.id}
                                                className="border-b hover:bg-muted/50 transition-colors cursor-pointer"
                                                onClick={() => {
                                                    setSelectedRequest(request);
                                                    setShowDetailDialog(true);
                                                }}
                                            >
                                                <td className="p-3 font-mono font-medium">#{request.id}</td>
                                                <td className="p-3 font-medium">
                                                    {request.name || 'N/A'}
                                                </td>
                                                <td className="p-3">{request.quantity}</td>
                                                <td className="p-3">
                                                    <div className="flex items-center gap-2">
                                                          <User className="w-3 h-3 text-muted-foreground" />
                                                        {request.description || 'Unknown'}
                                                    </div>
                                                </td>
                                                 <td className="p-3">
                                                    <Badge className={`text-xs ${priorityConfig.color}`}>
                                                        {priorityConfig.label}
                                                    </Badge>
                                                </td>
                                                <td className="p-3 text-muted-foreground">
                                                    {formatDate(request.created_at)}
                                                </td>
                                                <td className="p-3">
                                                    <Badge className={`text-xs ${statusConfig.color}`}>
                                                            <span className="flex items-center gap-1">
                                                                {statusConfig.icon}
                                                                {statusConfig.label}
                                                            </span>
                                                    </Badge>
                                                </td>
                                                <td className="p-3">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedRequest(request);
                                                            setShowDetailDialog(true);
                                                        }}
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </Button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="8" className="text-center py-12">
                                            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                                            <p className="text-muted-foreground">No requests found</p>
                                            <Button
                                                variant="link"
                                                onClick={() => setShowAddDialog(true)}
                                            >
                                                Create a new request
                                            </Button>
                                        </td>
                                    </tr>
                                )}
                                </tbody>*/}
                            </table>
                        </div>
                        <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
                            <span>Showing {filteredRequests?.length} of {displayedRequests?.length} requests</span>
                            <span>Last updated: {new Date().toLocaleString()}</span>
                        </div>
                    </>
                )}
            </Card>

            <PaymentDetailModal open={showDetailDialog} onOpenChange={setShowDetailDialog} paymentData={selectedLabStock}/>
            <PaymentEditModal open={showEditLabStock} onOpenChange={setShowEditLabStock} paymentData={selectedLabStock}/>

            {/* Add Request Dialog */}
            <Dialog open={showAddDialog} onOpenChange={(open) => {
                setShowAddDialog(open);
                if (!open) resetForm();
            }}>
                <DialogContent className="max-w-lg max-h-[90vh] overflow-hidden flex flex-col">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Plus className="w-5 h-5 text-primary" />
                            New Drug Request
                        </DialogTitle>
                        <DialogDescription>
                            Request additional stock for a drug
                        </DialogDescription>
                    </DialogHeader>

                    <ScrollArea className="flex-1 pr-4">
                        <div className="space-y-4 py-4">
                            {/* <div>
                                <Label className="text-sm font-medium">Select Drug *</Label>
                                <Select
                                    value={formData.drug_id}
                                    onValueChange={(value) => setFormData({ ...formData, drug_id: value })}
                                >
                                    <SelectTrigger className="mt-1.5">
                                        <SelectValue placeholder="Search and select a drug..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {drugs.map((drug) => (
                                            <SelectItem key={drug.id} value={drug.id.toString()}>
                                                <div className="flex items-center gap-2">
                                                    <span>{drug.name}</span>
                                                    <span className="text-xs text-muted-foreground">
                                                        (Stock: {drug.quantity})
                                                    </span>
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>*/}

                            <div>
                                <Label className="text-sm font-medium">Drug Name </Label>
                                <Input

                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Enter Drug Name"
                                    className="mt-1.5"
                                />
                            </div>
                            <div>
                                <Label className="text-sm font-medium">Generic Name </Label>
                                <Input

                                    value={formData.generic}
                                    onChange={(e) => setFormData({ ...formData, generic: e.target.value })}
                                    placeholder="Enter Drug Name"
                                    className="mt-1.5"
                                />
                            </div>

                            <div>
                                <Label className="text-sm font-medium">Quantity *</Label>
                                <Input
                                    type="number"
                                    min="1"
                                    value={formData.quantity}
                                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                    placeholder="Enter quantity needed"
                                    className="mt-1.5"
                                />
                            </div>

                            {/* <div>
                                <Label className="text-sm font-medium">Priority</Label>
                                <Select
                                    value={formData.priority}
                                    onValueChange={(value) => setFormData({ ...formData, priority: value })}
                                >
                                    <SelectTrigger className="mt-1.5">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="urgent">
                                            <span className="text-red-600">🔴 Urgent</span>
                                        </SelectItem>
                                        <SelectItem value="high">
                                            <span className="text-orange-600">🟠 High</span>
                                        </SelectItem>
                                        <SelectItem value="normal">
                                            <span className="text-blue-600">🔵 Normal</span>
                                        </SelectItem>
                                        <SelectItem value="low">
                                            <span className="text-gray-600">⚪ Low</span>
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
*/}
                            <div>
                                <Label className="text-sm font-medium">Description</Label>
                                <Textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Why is this request needed?"
                                    className="mt-1.5 min-h-[80px]"
                                />
                            </div>

                            {/*<div>
                                <Label className="text-sm font-medium">Additional Notes</Label>
                                <Textarea
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                    placeholder="Any additional information..."
                                    className="mt-1.5 min-h-[80px]"
                                />
                            </div>*/}
                        </div>
                    </ScrollArea>

                    <DialogFooter className="border-t pt-4 flex-shrink-0">
                        <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                            Cancel
                        </Button>
                        <Button
                            onClick={handleSubmitRequest}
                            disabled={isSubmitting || !formData.name || !formData.quantity}
                            className="bg-gradient-to-r from-primary to-primary/80"
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                                    Submitting...
                                </>
                            ) : (
                                'Submit Request'
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Request Details Dialog */}
            {/* <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
                    {selectedLabStock && (
                        <>
                            <DialogHeader>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <DialogTitle className="flex items-center gap-2">
                                            <Package className="w-5 h-5 text-primary" />
                                            Payment Details
                                        </DialogTitle>
                                        <DialogDescription>
                                            Payment #{selectedLabStock.id} • {formatDate(selectedLabStock.created_at)}
                                        </DialogDescription>
                                    </div>
                                    <Badge className={`text-xs ${getStatusConfig(selectedLabStock.status).color}`}>
                                        <span className="flex items-center gap-1">
                                            {getStatusConfig(selectedLabStock.status).icon}
                                            {getStatusConfig(selectedLabStock.status).label}
                                        </span>
                                    </Badge>
                                </div>
                            </DialogHeader>

                            <ScrollArea className="flex-1 pr-4">
                                <div className="space-y-6 py-4">
                                     Drug Info
                                    <Card className="p-4 bg-muted/30">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-xs text-muted-foreground">Lab Item</p>
                                                <p className="font-semibold text-lg">
                                                    {selectedLabStock.title}
                                                </p>
                                                 <p className="text-sm text-muted-foreground">
                                                    {selectedLabStock?.payment_type || 'N/A'}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-muted-foreground">Requested Quantity</p>
                                                <p className="font-bold text-2xl text-primary">
                                                    {selectedLabStock.invoice_id}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Current Stock: {selectedLabStock.amount || 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                    </Card>

                                     Request Details
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Card className="p-4">
                                            <p className="text-xs text-muted-foreground">Requested By</p>
                                            <p className="font-medium flex items-center gap-2">
                                                <User className="w-4 h-4 text-muted-foreground" />
                                                {selectedRequest.requested_by_name || 'Unknown'}
                                            </p>
                                        </Card>
                                        <Card className="p-4">
                                            <p className="text-xs text-muted-foreground">Priority</p>
                                            <Badge className={`mt-1 ${getPriorityConfig(selectedRequest.priority).color}`}>
                                                {getPriorityConfig(selectedRequest.priority).label}
                                            </Badge>
                                        </Card>
                                    </div>

                                     Reason & Notes

                                    <Card className="p-4">
                                        <p className="text-xs text-muted-foreground flex items-center gap-2">
                                            <MessageSquare className="w-4 h-4" />
                                            Description
                                        </p>
                                        <p className="text-sm mt-1">{selectedLabStock.description}</p>
                                    </Card>


                                    {selectedLabStock.notes && (
                                        <Card className="p-4">
                                            <p className="text-xs text-muted-foreground flex items-center gap-2">
                                                <FileText className="w-4 h-4" />
                                                Additional Notes
                                            </p>
                                            <p className="text-sm mt-1">{selectedLabStock.notes}</p>
                                        </Card>
                                    )}

                                     Timeline
                                    <Card className="p-4">
                                        <p className="text-xs text-muted-foreground mb-3">Timeline</p>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                                                    <Clock className="w-4 h-4 text-blue-600" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium">Request Created</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {formatDate(selectedLabStock.created_at)}
                                                    </p>
                                                </div>
                                            </div>
                                            {selectedLabStock.updated_at !== selectedLabStock.created_at && (
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                                        selectedLabStock.status === 'credit'
                                                            ? 'bg-green-100'
                                                            : selectedLabStock.status === 'debit'
                                                                ? 'bg-red-100'
                                                                : 'bg-yellow-100'
                                                    }`}>
                                                        {selectedLabStock.status === 'credit' && (
                                                            <CheckCircle className="w-4 h-4 text-green-600" />
                                                        )}
                                                        {selectedLabStock.status === 'debit' && (
                                                            <XCircle className="w-4 h-4 text-red-600" />
                                                        )}
                                                        {selectedLabStock.completion_status === 'pending' && (
                                                            <Clock className="w-4 h-4 text-yellow-600" />
                                                        )}
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-sm font-medium">Status Updated</p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {formatDate(selectedLabStock.updated_at)}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </Card>
                                </div>
                            </ScrollArea>

                             Actions
                            <DialogFooter className="border-t pt-4 flex-shrink-0 flex-wrap gap-2">
                                 {selectedRequest.status === 'pending' && (
                                    <>
                                        <Button
                                            variant="outline"
                                            className="border-red-200 text-red-600 hover:bg-red-50"
                                            onClick={() => handleStatusUpdate(selectedRequest.id, 'rejected')}
                                        >
                                            <XCircle className="w-4 h-4 mr-1" />
                                            Reject
                                        </Button>
                                        <Button
                                            className="bg-green-600 hover:bg-green-700"
                                            onClick={() => handleStatusUpdate(selectedRequest.id, 'approved')}
                                        >
                                            <CheckCircle className="w-4 h-4 mr-1" />
                                            Approve
                                        </Button>
                                    </>
                                )}
                                <Button variant="outline" onClick={() => setShowDetailDialog(false)}>
                                    Close
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </DialogContent>
            </Dialog>*/}


            {/*
            <Dialog open={showEditLabStock} onOpenChange={()=>{ setShowEditLabStock(false); }}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">

                    {selectedLabStock && (
                        <>
                            <DialogHeader>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <DialogTitle className="flex items-center gap-2">
                                            <Package className="w-5 h-5 text-primary" />
                                            {selectedLabStock.name} Details
                                        </DialogTitle>
                                        <DialogDescription>
                                            Request #{selectedLabStock.id} • {formatDate(selectedLabStock.created_at)}
                                        </DialogDescription>
                                    </div>
                                     <Badge className={`text-xs ${getStatusConfig(selectedRequest.status).color}`}>
                                        <span className="flex items-center gap-1">
                                            {getStatusConfig(selectedRequest.status).icon}
                                          {getStatusConfig(selectedRequest.status).label}
                                        </span>
                      </Badge>
                                </div>
                            </DialogHeader>

                            <ScrollArea className="flex-1 pr-4">
                                <div className="space-y-6 py-4">
                                     Drug Info
                                    <Card className="p-4 bg-muted/30">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-xs text-muted-foreground">Lab Item</p>
                                                <p className="font-semibold text-lg">
                                                    {selectedRequest.name ?? selectedRequest.drug_stock.name ?? 'N/A'}
                                                </p>
                                                <Input

                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    placeholder="Enter quantity needed"
                                                    className="mt-1.5"
                                                />
                                                <Input

                                                    value={formData.generic}
                                                    onChange={(e) => setFormData({ ...formData, generic: e.target.value })}
                                                    placeholder="Enter generic Name"
                                                    className="mt-1.5"
                                                />
                                                 <p className="text-sm text-muted-foreground">
                                                    {selectedRequest.generic ?? selectedRequest.drug_stock.generic ??'N/A'}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-muted-foreground"> Quantity</p>
                                                <p className="font-bold text-2xl text-primary">
                              {selectedRequest.quantity}
                            </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Requested Stock: {selectedLabStock.quantity || 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                    </Card>

                                     Request Details
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Card className="p-4">
                                            <p className="text-xs text-muted-foreground">Requested By</p>
                                            <p className="font-medium flex items-center gap-2">
                                                <User className="w-4 h-4 text-muted-foreground" />
                                                {selectedRequest.requested_by_name || 'Unknown'}
                                            </p>
                                        </Card>
                                        <Card className="p-4">
                                            <p className="text-xs text-muted-foreground">Priority</p>
                                            <Badge className={`mt-1 ${getPriorityConfig(selectedRequest.priority).color}`}>
                                                {getPriorityConfig(selectedRequest.priority).label}
                                            </Badge>
                                        </Card>
                                    </div>

                                     Reason & Notes


                                    <Card className="p-4">
                                        <p className="text-xs text-muted-foreground flex items-center gap-2">
                                            <NotebookPen className="w-4 h-4" />
                                            Item Description
                                        </p>
                                        <Input

                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            placeholder="Enter quantity needed"
                                            className="mt-1.5"
                                        />
                                        <p className="text-sm mt-1">{selectedRequest.description ?? selectedRequest.drug_stock.description}</p>
                                    </Card>


                                    <div>
                                        <Label className="text-sm font-medium">Quantity *</Label>
                                        <Input
                                            type="number"
                                            min="1"
                                            value={formData.quantity }
                                            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                            placeholder={`Requested Quantity : ${selectedLabStock.quantity}`}
                                            className="mt-1.5"
                                        />
                                    </div>

                                     <div>
                                        <Label className="text-sm font-medium">Title *</Label>
                                        <Input

                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            placeholder="Enter quantity needed"
                                            className="mt-1.5"
                                        />
                                    </div>

                                    <div>
                                        <Label className="text-sm font-medium">Price *</Label>
                                        <Input

                                            value={formData.amount}
                                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                            placeholder="Enter quantity needed"
                                            className="mt-1.5"
                                        />
                                    </div>


                                </div>
                            </ScrollArea>

                             Actions
                            <DialogFooter className="border-t pt-4 flex-shrink-0 flex-wrap gap-2">
                                 {selectedRequest.status === 'pending' && (
                                    <>
                                        <Button
                                            variant="outline"
                                            className="border-red-200 text-red-600 hover:bg-red-50"
                                            onClick={() => handleStatusUpdate(selectedRequest.id, 'rejected')}
                                        >
                                            <XCircle className="w-4 h-4 mr-1" />
                                            Reject
                                        </Button>
                                        <Button
                                            className="bg-green-600 hover:bg-green-700"
                                            onClick={() => handleStatusUpdate(selectedRequest.id, 'approved')}
                                        >
                                            <CheckCircle className="w-4 h-4 mr-1" />
                                            Approve
                                        </Button>
                                    </>
                                )}
                                <Button variant="primary" onClick={() => {
                                    setShowEditLabStock(false)
                                    setFormData({})
                                }}>
                                    cancel
                                </Button>
                                <Button variant="outline" onClick={() => handleDrugEdit()}>
                                    Update Drug
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </DialogContent>
            </Dialog>
*/}


            <Dialog open={showRestockDialog} onOpenChange={()=>{ setShowRestockDialog(false); setFormData({})}}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
                    {selectedRequest && (
                        <>
                            <DialogHeader>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <DialogTitle className="flex items-center gap-2">
                                            <Package className="w-5 h-5 text-primary" />
                                            {selectedRequest?.name} Details
                                        </DialogTitle>
                                        <DialogDescription>
                                            Request #{selectedRequest.id} • {formatDate(selectedRequest.created_at)}
                                        </DialogDescription>
                                    </div>
                                    {/* <Badge className={`text-xs ${getStatusConfig(selectedRequest.status).color}`}>
                                        <span className="flex items-center gap-1">
                                            {getStatusConfig(selectedRequest.status).icon}
                                          {getStatusConfig(selectedRequest.status).label}
                                        </span>
                      </Badge>*/}
                                </div>
                            </DialogHeader>

                            <ScrollArea className="flex-1 pr-4">
                                <div className="space-y-6 py-4">
                                    {/* Drug Info */}
                                    <Card className="p-4 bg-muted/30">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-xs text-muted-foreground">Drug Name</p>
                                                <p className="font-semibold text-lg">
                                                    {selectedRequest?.name ?? selectedRequest?.lab_stock.name ?? 'N/A'}
                                                </p>
                                                {/* <p className="text-sm text-muted-foreground">
                                                    {selectedRequest.generic ?? selectedRequest.drug_stock.generic ??'N/A'}
                                                </p>*/}
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-muted-foreground"> Quantity</p>
                                                {/*<p className="font-bold text-2xl text-primary">
                              {selectedRequest.quantity}
                            </p>*/}
                                                <p className="text-xs text-black">
                                                    Current Stock: {selectedRequest.lab_stock.quantity || 'N/A'}
                                                </p>
                                                <p className="text-xs  text-primary">
                                                    Requested Stock: {selectedRequest.quantity || 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                    </Card>

                                    {/* Request Details */}
                                    {/*<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Card className="p-4">
                                            <p className="text-xs text-muted-foreground">Requested By</p>
                                            <p className="font-medium flex items-center gap-2">
                                                <User className="w-4 h-4 text-muted-foreground" />
                                                {selectedRequest.requested_by_name || 'Unknown'}
                                            </p>
                                        </Card>
                                        <Card className="p-4">
                                            <p className="text-xs text-muted-foreground">Priority</p>
                                            <Badge className={`mt-1 ${getPriorityConfig(selectedRequest.priority).color}`}>
                                                {getPriorityConfig(selectedRequest.priority).label}
                                            </Badge>
                                        </Card>
                                    </div>*/}

                                    {/* Reason & Notes */}


                                    <Card className="p-4">
                                        <p className="text-xs text-muted-foreground flex items-center gap-2">
                                            <NotebookPen className="w-4 h-4" />
                                            Drug Description
                                        </p>
                                        <p className="text-sm mt-1">{selectedRequest.description ?? selectedRequest.lab_stock.description}</p>
                                    </Card>


                                    <div>
                                        <Label className="text-sm font-medium"> Requested Quantity *</Label>
                                        <Input
                                            type="number"
                                            min="1"
                                            value={formData.quantity}
                                            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                            placeholder="Enter quantity needed"
                                            className="mt-1.5"
                                        />
                                    </div>

                                    {/*<div>
                                        <Label className="text-sm font-medium">Title *</Label>
                                        <Input

                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            placeholder="Enter quantity needed"
                                            className="mt-1.5"
                                        />
                                    </div>*/}

                                    <div>
                                        <Label className="text-sm font-medium">Amount *</Label>
                                        <Input

                                            value={formData?.lab_stock?.amount}
                                            onChange={(e) => setFormData({ ...formData, lab_stock:{...formData.lab_stock, amount: e.target.value }})}
                                            placeholder="Enter unit price"
                                            className="mt-1.5"
                                        />
                                    </div>


                                </div>
                            </ScrollArea>

                            {/* Actions */}
                            <DialogFooter className="border-t pt-4 flex-shrink-0 flex-wrap gap-2">
                                {/* {selectedRequest.status === 'pending' && (
                                    <>
                                        <Button
                                            variant="outline"
                                            className="border-red-200 text-red-600 hover:bg-red-50"
                                            onClick={() => handleStatusUpdate(selectedRequest.id, 'rejected')}
                                        >
                                            <XCircle className="w-4 h-4 mr-1" />
                                            Reject
                                        </Button>
                                        <Button
                                            className="bg-green-600 hover:bg-green-700"
                                            onClick={() => handleStatusUpdate(selectedRequest.id, 'approved')}
                                        >
                                            <CheckCircle className="w-4 h-4 mr-1" />
                                            Approve
                                        </Button>
                                    </>
                                )}*/}
                                <Button variant="primary" onClick={() => {
                                    setShowRestockDialog(false)
                                    setFormData({})
                                }}>
                                    cancel
                                </Button>
                                <Button variant="secondary" onClick={() => handleRequest()}>
                                    Approve
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </DialogContent>
            </Dialog>


            {/*

            <Dialog open={showApprovalDialog} onOpenChange={()=>{ setShowApprovalDialog(false); setFormData({})}}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
                    {selectedLabStock && (
                        <>
                            <DialogHeader>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <DialogTitle className="flex items-center gap-2">
                                            <Package className="w-5 h-5 text-primary" />
                                            {selectedLabStock.name} Details
                                        </DialogTitle>
                                        <DialogDescription>
                                            Request #{selectedLabStock.id} • {formatDate(selectedLabStock.created_at)}
                                        </DialogDescription>
                                    </div>
                                     <Badge className={`text-xs ${getStatusConfig(selectedRequest.status).color}`}>
                                        <span className="flex items-center gap-1">
                                            {getStatusConfig(selectedRequest.status).icon}
                                          {getStatusConfig(selectedRequest.status).label}
                                        </span>
                      </Badge>
                                </div>
                            </DialogHeader>

                            <ScrollArea className="flex-1 pr-4">
                                <div className="space-y-6 py-4">
                                     Drug Info
                                    <Card className="p-4 bg-muted/30">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-xs text-muted-foreground">Drug Name</p>
                                                <p className="font-semibold text-lg">
                                                    {selectedLabStock.name ?? selectedLabStock.lab_stock.name ?? 'N/A'}
                                                </p>

                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-muted-foreground"> Quantity</p>
                                                <p className="font-bold text-2xl text-primary">
                              {selectedRequest.quantity}
                            </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Requested Stock: {selectedLabStock.quantity || 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                    </Card>

                                     Request Details
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Card className="p-4">
                                            <p className="text-xs text-muted-foreground">Requested By</p>
                                            <p className="font-medium flex items-center gap-2">
                                                <User className="w-4 h-4 text-muted-foreground" />
                                                {selectedRequest.requested_by_name || 'Unknown'}
                                            </p>
                                        </Card>
                                        <Card className="p-4">
                                            <p className="text-xs text-muted-foreground">Priority</p>
                                            <Badge className={`mt-1 ${getPriorityConfig(selectedRequest.priority).color}`}>
                                                {getPriorityConfig(selectedRequest.priority).label}
                                            </Badge>
                                        </Card>
                                    </div>

                                     Reason & Notes


                                    <Card className="p-4">
                                        <p className="text-xs text-muted-foreground flex items-center gap-2">
                                            <NotebookPen className="w-4 h-4" />
                                            Drug Description
                                        </p>
                                        <p className="text-sm mt-1">{selectedLabStock.description ?? selectedLabStock.lab_stock.description}</p>
                                    </Card>


                                    <div>
                                        <Label className="text-sm font-medium"> Requested Quantity *</Label>
                                        <Input
                                            type="number"
                                            min="1"
                                            value={formData.quantity}
                                            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                            placeholder="Enter quantity needed"
                                            className="mt-1.5"
                                        />
                                    </div>

                                    <div>
                                        <Label className="text-sm font-medium">Title *</Label>
                                        <Input

                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            placeholder="Enter quantity needed"
                                            className="mt-1.5"
                                        />
                                    </div>

                                    <div>
                                        <Label className="text-sm font-medium">Amount *</Label>
                                        <Input

                                            value={formData.amount}
                                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                            placeholder="Enter unit price"
                                            className="mt-1.5"
                                        />
                                    </div>


                                </div>
                            </ScrollArea>

                             Actions
                            <DialogFooter className="border-t pt-4 flex-shrink-0 flex-wrap gap-2">
                                 {selectedRequest.status === 'pending' && (
                                    <>
                                        <Button
                                            variant="outline"
                                            className="border-red-200 text-red-600 hover:bg-red-50"
                                            onClick={() => handleStatusUpdate(selectedRequest.id, 'rejected')}
                                        >
                                            <XCircle className="w-4 h-4 mr-1" />
                                            Reject
                                        </Button>
                                        <Button
                                            className="bg-green-600 hover:bg-green-700"
                                            onClick={() => handleStatusUpdate(selectedRequest.id, 'approved')}
                                        >
                                            <CheckCircle className="w-4 h-4 mr-1" />
                                            Approve
                                        </Button>
                                    </>
                                )}
                                <Button variant="primary" onClick={() => {
                                    setShowRestockDialog(false)
                                    setFormData({})
                                }}>
                                    cancel
                                </Button>
                                <Button variant="secondary" onClick={() => handleLabStockApproval()}>
                                    Approve
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </DialogContent>
            </Dialog>
*/}





        </div>
    );
};

export default OwnerPharmacy;