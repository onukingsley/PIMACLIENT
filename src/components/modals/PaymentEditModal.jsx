import React, {useEffect, useState} from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    Receipt,
    User,
    Calendar,
    Clock,
    CreditCard,
    Banknote,
    FileText,
    CheckCircle,
    XCircle,
    AlertCircle,
    ArrowRight,
    Printer,
    Download,
    Building2,
    Phone,
    Mail,
    Hash,
    DollarSign,
    Package,
    Pill,
    FlaskConical,
    Stethoscope,
    Wallet,
    TrendingUp,
    TrendingDown,
    X,
    FileSignature,
    UserCircle,
    Activity,
    Syringe,
    Clipboard,
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import StatusBadge from '@/components/common/StatusBadge';
import axiosClient from "../../service/axiosClient.js";

const PaymentEditModal = ({ open, onOpenChange, paymentData }) => {

    const [formData, setFormData] = useState({})

    useEffect(()=>{
        setFormData(paymentData)
        console.log(paymentData)
    },[paymentData])


    const handleUpdate = ()=>{
        axiosClient.post('/updateAdminPayment', formData)
            .then(({data})=>{
                console.log(data)
            }).catch(e=>console.log(e))
    }

    const formatDate = (date) => {
        if (!date) return 'N/A';
        return format(new Date(date), 'MMM dd, yyyy • h:mm a');
    };

    const formatCurrency = (amount) => {
        if (!amount) return '₦0';
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const getStatusConfig = (status, completionStatus) => {
        if (status === 'credit') {
            return {
                label: 'Credit',
                color: 'bg-green-100 text-green-700 border-green-200',
                icon: <TrendingUp className="w-4 h-4" />,
            };
        }
        if (status === 'debit') {
            return {
                label: 'Debit',
                color: 'bg-red-100 text-red-700 border-red-200',
                icon: <TrendingDown className="w-4 h-4" />,
            };
        }
        if (completionStatus === 'pending') {
            return {
                label: 'Pending',
                color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
                icon: <Clock className="w-4 h-4" />,
            };
        }
        return {
            label: 'Completed',
            color: 'bg-blue-100 text-blue-700 border-blue-200',
            icon: <CheckCircle className="w-4 h-4" />,
        };
    };

    const getPaymentTypeIcon = (type) => {
        const icons = {
            consultation: <Stethoscope className="w-5 h-5" />,
            drugSales: <Pill className="w-5 h-5" />,
            labTest: <FlaskConical className="w-5 h-5" />,
            enrollment: <User className="w-5 h-5" />,
            labstock: <Package className="w-5 h-5" />,
        };
        return icons[type] || <Receipt className="w-5 h-5" />;
    };

    const getPaymentTypeLabel = (type) => {
        const labels = {
            consultation: 'Consultation',
            drugSales: 'Drug Sales',
            labTest: 'Lab Test',
            enrollment: 'Enrollment',
            labstock: 'Lab Stock',
        };
        return labels[type] || type || 'Payment';
    };

    // Render related details based on payment type
    const renderRelatedDetails = () => {
        const type = paymentData?.payment_type;

        // Consultation Details
        //if (type === 'consultation' && paymentData?.consultation?.length > 0) {
        if (paymentData?.consultation?.length > 0) {
            const consultation = paymentData.consultation[0];
            return (
                <Card className="p-4 mb-6 border-2 border-blue-200 bg-blue-50/30">
                    <h4 className="font-medium mb-4 flex items-center gap-2 text-blue-700">
                        <Stethoscope className="w-5 h-5" />
                        Consultation Details
                        <Badge variant="outline" className="ml-auto text-xs">
                            #{consultation.id}
                        </Badge>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Consultation ID</span>
                            <span className="text-sm font-medium">#{consultation.id}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Patient ID</span>
                            <span className="text-sm font-medium">#{consultation.patient_id}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Doctor ID</span>
                            <span className="text-sm font-medium">#{consultation.doctor_id}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Payment Status</span>
                            <StatusBadge status={consultation.payment_status || 'pending'} size="sm" />
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Attendance Status</span>
                            <StatusBadge status={consultation.attendance_status || 'pending'} size="sm" />
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Amount</span>
                            <span className="text-sm font-bold text-primary">{formatCurrency(consultation.amount)}</span>
                        </div>
                    </div>
                </Card>
            );
        }

        // Drug Sales Details
        // if (type === 'drugSales' && paymentData?.sales?.length > 0) {
        if ( paymentData?.sales?.length > 0) {
            const sale = paymentData.sales[0];
            return (
                <Card className="p-4 mb-6 border-2 border-orange-200 bg-orange-50/30">
                    <h4 className="font-medium mb-4 flex items-center gap-2 text-orange-700">
                        <Pill className="w-5 h-5" />
                        Drug Sale Details
                        <Badge variant="outline" className="ml-auto text-xs">
                            #{sale.id}
                        </Badge>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Sale ID</span>
                            <span className="text-sm font-medium">#{sale.id}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Diagnosis ID</span>
                            <span className="text-sm font-medium">#{sale.diagnosis_id}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Patient ID</span>
                            <span className="text-sm font-medium">#{sale.patient_id}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Payment Status</span>
                            <StatusBadge status={sale.payment_status || 'pending'} size="sm" />
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Delivery Status</span>
                            <StatusBadge status={sale.delivery_status || 'pending'} size="sm" />
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Total Amount</span>
                            <span className="text-sm font-bold text-primary">{formatCurrency(sale.total_amount)}</span>
                        </div>
                    </div>
                </Card>
            );
        }

        // Lab Test Details
        //if (type === 'labTest' && paymentData?.lab_test?.length > 0) {
        if ( paymentData?.lab_test?.length > 0) {
            const labTest = paymentData.lab_test[0];
            return (
                <Card className="p-4 mb-6 border-2 border-purple-200 bg-purple-50/30">
                    <h4 className="font-medium mb-4 flex items-center gap-2 text-purple-700">
                        <FlaskConical className="w-5 h-5" />
                        Lab Test Details
                        <Badge variant="outline" className="ml-auto text-xs">
                            #{labTest.id}
                        </Badge>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Test ID</span>
                            <span className="text-sm font-medium">#{labTest.id}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Diagnosis ID</span>
                            <span className="text-sm font-medium">#{labTest.diagnosis_id}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Test Name</span>
                            <span className="text-sm font-medium">{labTest.lab_test_name}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Progress Status</span>
                            <StatusBadge status={labTest.lab_test_progress_status || 'pending'} size="sm" />
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Payment Status</span>
                            <StatusBadge status={labTest.lab_test_payment_status || 'pending'} size="sm" />
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Amount</span>
                            <span className="text-sm font-bold text-primary">{formatCurrency(labTest.lab_test_amount)}</span>
                        </div>
                    </div>
                </Card>
            );
        }

        // Enrollment Details
        //if (type === 'enrollment' && paymentData?.patient_user) {
        if ( paymentData?.patient_user) {
            const patient = paymentData.patient_user;
            return (
                <Card className="p-4 mb-6 border-2 border-green-200 bg-green-50/30">
                    <h4 className="font-medium mb-4 flex items-center gap-2 text-green-700">
                        <User className="w-5 h-5" />
                        Patient Enrollment Details
                        <Badge variant="outline" className="ml-auto text-xs">
                            {patient.regID}
                        </Badge>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Patient Name</span>
                            <span className="text-sm font-medium">{patient.name}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Reg ID</span>
                            <span className="text-sm font-medium">{patient.regID}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Email</span>
                            <span className="text-sm font-medium">{patient.email}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Phone</span>
                            <span className="text-sm font-medium">{patient.phone_no}</span>
                        </div>
                    </div>
                </Card>
            );
        }

        // Lab Stock Details
        //if (type === 'labstock' && paymentData?.lab_stock?.length > 0) {
        if ( paymentData?.lab_stock?.length > 0) {
            const labStock = paymentData.lab_stock[0];
            return (
                <Card className="p-4 mb-6 border-2 border-indigo-200 bg-indigo-50/30">
                    <h4 className="font-medium mb-4 flex items-center gap-2 text-indigo-700">
                        <Package className="w-5 h-5" />
                        Lab Stock Details
                        <Badge variant="outline" className="ml-auto text-xs">
                            #{labStock.id}
                        </Badge>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Stock ID</span>
                            <span className="text-sm font-medium">#{labStock.id}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Name</span>
                            <span className="text-sm font-medium">{labStock.name}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Quantity</span>
                            <span className="text-sm font-medium">{labStock.quantity}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 rounded-lg bg-white/60">
                            <span className="text-xs text-muted-foreground">Status</span>
                            <StatusBadge status={labStock.status || 'pending'} size="sm" />
                        </div>
                    </div>
                </Card>
            );
        }

        return null;
    };

    if (!paymentData) return null;

    const statusConfig = getStatusConfig(paymentData.status, paymentData.completion_status);
    const patient = paymentData.patient_user;
    const accountant = paymentData.signed_accountant;
    const rate = paymentData.rates;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="!max-w-3xl w-full max-h-[90vh] overflow-hidden p-0 flex flex-col">
                {/* Header */}
                <DialogHeader className="px-6 py-4 border-b flex-shrink-0 bg-gradient-to-r from-primary/5 to-primary/10">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-xl bg-primary/10">
                                {getPaymentTypeIcon(paymentData.payment_type)}
                            </div>
                            <div>
                                <DialogTitle className="text-xl font-bold flex items-center gap-3">
                                    Payment Details
                                    <Badge className={cn("text-xs font-medium", statusConfig.color)}>
                                        <span className="flex items-center gap-1">
                                            {statusConfig.icon}
                                            {statusConfig.label}
                                        </span>
                                    </Badge>
                                </DialogTitle>
                                <DialogDescription className="text-sm text-muted-foreground mt-1">
                                    Invoice: {paymentData.invoice_id} • {formatDate(paymentData.created_at)}
                                </DialogDescription>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">
                                <Printer className="w-4 h-4 mr-1" />
                                Print
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onOpenChange(false)}
                                className="h-8 w-8 p-0"
                            >
                                <X className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </DialogHeader>

                {/* Content */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                    {/* Summary Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                        <Card className="p-4 bg-muted/30">
                            <p className="text-xs text-muted-foreground">Amount</p>
                            <p className="text-xl font-bold text-primary">{formatCurrency(paymentData.amount)}</p>
                        </Card>
                        <Card className="p-4 bg-muted/30">
                            <p className="text-xs text-muted-foreground">Type</p>
                            <p className="text-sm font-medium capitalize">{getPaymentTypeLabel(paymentData.payment_type)}</p>
                        </Card>
                        <Card className="p-4 bg-muted/30">
                            <p className="text-xs text-muted-foreground">Status</p>
                            <Badge className={cn("text-xs", statusConfig.color)}>
                                {statusConfig.label}
                            </Badge>
                        </Card>
                        <Card className="p-4 bg-muted/30">
                            <p className="text-xs text-muted-foreground">Balance</p>
                            <p className="text-sm font-medium">
                                {paymentData.outStanding_balance && parseInt(paymentData.outStanding_balance) > 0
                                    ? formatCurrency(paymentData.outStanding_balance)
                                    : 'Completed'}
                            </p>
                        </Card>
                    </div>

                    {/* Payment Info */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
                        <Card className="p-4">
                            <h4 className="font-medium mb-3 flex items-center gap-2">
                                <CreditCard className="w-4 h-4 text-primary" />
                                Payment Information
                            </h4>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Invoice ID</span>
                                    <span className="font-mono font-medium">
                                        <Input
                                            value={formData?.invoice_id}
                                            onChange={(e) => setFormData({ ...formData, invoice_id: e.target.value })}
                                            placeholder="Enter quantity needed"
                                            className="mt-1.5"
                                        />
                                    </span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Payment Type</span>
                                    <span className="font-medium capitalize">{getPaymentTypeLabel(paymentData.payment_type)}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Amount</span>
                                    <span className="font-mono font-medium">
                                        <Input
                                            value={formData?.amount}
                                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                            placeholder="Enter quantity needed"
                                            className="mt-1.5"
                                        />
                                    </span>                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Outstanding Balance</span>
                                    {/*<span className="font-medium text-red-600">
                                        {paymentData.outStanding_balance && parseInt(paymentData.outStanding_balance) > 0
                                            ? formatCurrency(paymentData.outStanding_balance)
                                            : '₦0'}
                                    </span>*/}

                                    <span className="font-mono font-medium">
                                        <Input
                                            value={formData?.outStanding_balance}
                                            onChange={(e) => setFormData({ ...formData, outStanding_balance: e.target.value })}
                                            placeholder="Enter outstanding Balance"
                                            className="mt-1.5"
                                        />
                                    </span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Rate</span>
                                    <span className="font-medium">{rate?.title || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Status</span>
                                    <span className="font-mono font-medium">
                                        <Input
                                            value={formData?.status}
                                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                            placeholder="Enter quantity needed"
                                            className="mt-1.5"
                                        />
                                    </span>

                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Completion Status</span>
                                    <span className="font-mono font-medium">
                                        <Input
                                            value={formData?.completion_status}
                                            onChange={(e) => setFormData({ ...formData, completion_status: e.target.value })}
                                            placeholder="Enter quantity needed"
                                            className="mt-1.5"
                                        />
                                    </span>

                                </div>
                            </div>
                        </Card>

                        <Card className="p-4">
                            <h4 className="font-medium mb-3 flex items-center gap-2">
                                <User className="w-4 h-4 text-primary" />
                                Patient Information
                            </h4>
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <User className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="font-medium">{patient?.name || 'Unknown'}</p>
                                    <p className="text-xs text-muted-foreground">{patient?.regID || 'N/A'}</p>
                                </div>
                            </div>
                            <div className="space-y-2 text-sm">
                                <div className="flex items-center gap-2">
                                    <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                                    <span>{patient?.email || 'N/A'}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Phone className="w-3.5 h-3.5 text-muted-foreground" />
                                    <span>{patient?.phone_no || 'N/A'}</span>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Related Payment Details Section */}
                    {/*{renderRelatedDetails()}*/}

                    {/* Processed By */}
                    <Card className="p-4 mb-6">
                        <h4 className="font-medium mb-3 flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-primary" />
                            Processed By
                        </h4>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                                <User className="w-4 h-4 text-muted-foreground" />
                            </div>
                            <div>
                                <p className="font-medium">{accountant?.name || 'Unknown Accountant'}</p>
                                <p className="text-xs text-muted-foreground">{accountant?.regID || 'N/A'}</p>
                            </div>
                            <span className="ml-auto text-xs text-muted-foreground">
                                Processed: {formatDate(paymentData.created_at)}
                            </span>
                        </div>
                    </Card>

                    {/* Description */}
                    {paymentData?.description && (

                        <Card className="p-4">
                            <h4 className="font-medium  flex items-center gap-2">
                                <FileText className="w-4 h-4 text-primary" />
                                Description
                            </h4>
                            <Input
                                value={formData?.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                placeholder="Enter quantity needed"
                                className="mt-1.5"
                            />
                        </Card>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-3 border-t flex-shrink-0 flex items-center justify-between bg-muted/10">
                    <div className="text-xs text-muted-foreground">
                        <span className="font-medium">Payment ID:</span> #{paymentData.id}
                        <span className="mx-2">•</span>
                        <span className="font-medium">Status:</span>
                        <Badge className={cn("ml-1 text-[10px]", statusConfig.color)}>
                            {statusConfig.label}
                        </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
                            Close
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleUpdate()}>
                            Update Payment
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default PaymentEditModal;