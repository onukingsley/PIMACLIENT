import React, { useEffect, useState } from 'react';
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
    Tag,
    DollarSign,
    Calendar,
    Clock,
    FileText,
    Edit,
    Archive,
    AlertCircle,
    CheckCircle,
    XCircle,
    X,
    User,
    Building2,
    Hash,
    TrendingUp,
    TrendingDown,
    Stethoscope,
    Pill,
    FlaskConical,
    Package,
    Activity,
    CreditCard,
    Receipt,
    Save,
    RefreshCw,
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import StatusBadge from '@/components/common/StatusBadge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import axiosClient from '../../service/axiosClient.js';

const AddRateModal = ({ open, onOpenChange, onSuccess }) => {
    const [formData, setFormData] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

   /* useEffect(() => {
        if (rateData) {
            setFormData(rateData);
            console.log('Rate data loaded:', rateData);
        }
    }, [rateData]);*/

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

    const getRateTypeIcon = (type) => {
        const icons = {
            consultation: <Stethoscope className="w-5 h-5" />,
            drugSales: <Pill className="w-5 h-5" />,
            labTest: <FlaskConical className="w-5 h-5" />,
            enrollment: <User className="w-5 h-5" />,
            labstock: <Package className="w-5 h-5" />,
        };
        return icons[type] || <Tag className="w-5 h-5" />;
    };

    const getRateTypeLabel = (type) => {
        const labels = {
            consultation: 'Consultation',
            drugSales: 'Drug Sales',
            labTest: 'Lab Test',
            enrollment: 'Enrollment',
            labstock: 'Lab Stock',
        };
        return labels[type] || type || 'Rate';
    };

    const getStatusColor = (isActive) => {
        if (isActive === undefined || isActive === null) {
            return {
                color: 'bg-gray-100 text-gray-700 border-gray-200',
                icon: <AlertCircle className="w-4 h-4" />,
                label: 'Unknown',
            };
        }
        return isActive
            ? {
                color: 'bg-green-100 text-green-700 border-green-200',
                icon: <CheckCircle className="w-4 h-4" />,
                label: 'Active',
            }
            : {
                color: 'bg-red-100 text-red-700 border-red-200',
                icon: <XCircle className="w-4 h-4" />,
                label: 'Inactive',
            };
    };

    const handleUpdate = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await axiosClient.post('/addAdminRate', formData);
            console.log('Rate updated:', response.data);

            alert(response.data.message)


            if (onSuccess) {
                onSuccess(response.data);
            }

            onOpenChange(false);
        } catch (error) {
            console.error('Error updating rate:', error);
            setError(error.response?.data?.message || 'Failed to update rate. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleInputChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleStatusToggle = () => {
        setFormData((prev) => ({
            ...prev,
            is_active: !prev.is_active,
        }));
    };


    const statusConfig = getStatusColor(formData.is_active);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="!max-w-2xl w-full max-h-[90vh] overflow-hidden p-0 flex flex-col">
                {/* Header */}
                <DialogHeader className="px-6 py-4 border-b flex-shrink-0 bg-gradient-to-r from-primary/5 to-primary/10">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-xl bg-primary/10">
                                {getRateTypeIcon(formData.rate_type)}
                            </div>
                            <div>
                                <DialogTitle className="text-xl font-bold flex items-center gap-3">
                                    Add Rate
                                    <Badge className={cn("text-xs font-medium", statusConfig.color)}>
                                        <span className="flex items-center gap-1">
                                            {statusConfig.icon}
                                            {statusConfig.label}
                                        </span>
                                    </Badge>
                                </DialogTitle>
                                <DialogDescription className="text-sm text-muted-foreground mt-1">
                                    Rate ID: #{formData.id}
                                    {formData.created_at && ` • Created: ${formatDate(formData.created_at)}`}
                                </DialogDescription>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onOpenChange(false)}
                            className="h-8 w-8 p-0"
                        >
                            <X className="w-4 h-4" />
                        </Button>
                    </div>
                </DialogHeader>

                {/* Content */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                        <Card className="p-4 bg-muted/30">
                            <p className="text-xs text-muted-foreground">Rate Title</p>
                            <p className="text-lg font-semibold truncate">{formData.title || 'N/A'}</p>
                        </Card>
                        <Card className="p-4 bg-muted/30">
                            <p className="text-xs text-muted-foreground">Amount</p>
                            <p className="text-2xl font-bold text-primary">{formatCurrency(formData.amount)}</p>
                        </Card>
                        <Card className="p-4 bg-muted/30">
                            <p className="text-xs text-muted-foreground">Rate Type</p>
                            <div className="flex items-center gap-2 mt-1">
                                {getRateTypeIcon(formData.rate_type)}
                                <p className="text-sm font-medium capitalize">
                                    {getRateTypeLabel(formData.rate_type)}
                                </p>
                            </div>
                        </Card>
                    </div>

                    {/* Edit Form */}
                    <Card className="p-4 mb-6">
                        <h4 className="font-medium mb-4 flex items-center gap-2">
                            <Edit className="w-4 h-4 text-primary" />
                            Add Rate Information
                        </h4>
                        <div className="space-y-4">
                            {/* Rate ID (Read-only) */}
                           {/* <div>
                                <Label className="text-sm font-medium">Rate ID</Label>
                                <Input
                                    value={`#${formData.id}`}
                                    disabled
                                    className="bg-muted/50 mt-1.5"
                                />
                            </div>*/}

                            {/* Title */}
                            <div>
                                <Label className="text-sm font-medium">Title</Label>
                                <Input
                                    value={formData.title || ''}
                                    onChange={(e) => handleInputChange('title', e.target.value)}
                                    placeholder="Enter rate title"
                                    className="mt-1.5"
                                />
                            </div>

                            {/* Rate Type */}
                            <div>
                                <Label className="text-sm font-medium">Rate Type</Label>
                                <Select
                                    value={formData.rate_type || ''}
                                    onValueChange={(value) => handleInputChange('rate_type', value)}
                                >
                                    <SelectTrigger className="mt-1.5">
                                        <SelectValue placeholder="Select rate type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="consultation">Consultation</SelectItem>
                                        {/*<SelectItem value="drugSales">Drug Sales</SelectItem>*/}
                                        <SelectItem value="labTest">Lab Test</SelectItem>
                                        <SelectItem value="enrollment">Enrollment</SelectItem>
                                        <SelectItem value="others">others</SelectItem>
                                       {/* <SelectItem value="labstock">Lab Stock</SelectItem>*/}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Amount */}
                            <div>
                                <Label className="text-sm font-medium">Amount (₦)</Label>
                                <Input
                                    type="number"
                                    value={formData.amount || ''}
                                    onChange={(e) => handleInputChange('amount', e.target.value)}
                                    placeholder="Enter amount"
                                    className="mt-1.5"
                                />
                            </div>

                            {/* Status Toggle */}
                           {/* <div>
                                <Label className="text-sm font-medium">Status</Label>
                                <div className="flex items-center gap-3 mt-1.5">
                                    <Button
                                        type="button"
                                        variant={formData.is_active ? 'default' : 'outline'}
                                        className={cn(
                                            "gap-2",
                                            formData.is_active && "bg-green-600 hover:bg-green-700"
                                        )}
                                        onClick={handleStatusToggle}
                                    >
                                        {formData.is_active ? (
                                            <>
                                                <CheckCircle className="w-4 h-4" />
                                                Active
                                            </>
                                        ) : (
                                            <>
                                                <XCircle className="w-4 h-4" />
                                                Inactive
                                            </>
                                        )}
                                    </Button>
                                    <span className="text-xs text-muted-foreground">
                                        Click to toggle status
                                    </span>
                                </div>
                            </div>*/}

                            {/* Created At (Read-only) */}
                            {formData.created_at && (
                                <div>
                                    <Label className="text-sm font-medium">Created At</Label>
                                    <Input
                                        value={formatDate(formData.created_at)}
                                        disabled
                                        className="bg-muted/50 mt-1.5"
                                    />
                                </div>
                            )}

                            {/* Updated At (Read-only) */}
                            {formData.updated_at && (
                                <div>
                                    <Label className="text-sm font-medium">Last Updated</Label>
                                    <Input
                                        value={formatDate(formData.updated_at)}
                                        disabled
                                        className="bg-muted/50 mt-1.5"
                                    />
                                </div>
                            )}
                        </div>
                    </Card>

                    {/* Additional Information */}
                    <Card className="p-4">
                        <h4 className="font-medium mb-3 flex items-center gap-2">
                            <Activity className="w-4 h-4 text-primary" />
                            Rate Usage Information
                        </h4>
                        <div className="space-y-2 text-sm">
                           {/* <div className="flex items-center gap-2 text-muted-foreground">
                                <AlertCircle className="w-4 h-4" />
                                <span>
                                    {formData.is_active
                                        ? 'This rate is currently active and can be applied to new transactions.'
                                        : 'This rate is currently inactive and cannot be applied to new transactions.'}
                                </span>
                            </div>*/}
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Tag className="w-4 h-4" />
                                <span>
                                    Rate type: <span className="font-medium capitalize">{getRateTypeLabel(formData.rate_type)}</span>
                                </span>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Footer */}
                <div className="px-6 py-3 border-t flex-shrink-0 flex items-center justify-between bg-muted/10">
                    <div className="text-xs text-muted-foreground">
                        <span className="font-medium">Rate ID:</span> #{formData.id}
                        <span className="mx-2">•</span>
                        <span className="font-medium">Type:</span>
                        <span className="ml-1 capitalize">{getRateTypeLabel(formData.rate_type)}</span>
                        <span className="mx-2">•</span>
                        <span className="font-medium">Status:</span>
                        <Badge className={cn("ml-1 text-[10px]", statusConfig.color)}>
                            {statusConfig.label}
                        </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                                onOpenChange(false)
                                setFormData({})
                            }}
                            disabled={isLoading}
                        >
                            Cancel
                        </Button>
                        <Button
                            size="sm"
                            className="gap-2"
                            onClick={handleUpdate}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                    Adding...
                                </>
                            ) : (
                                <>
                                    <Save className="w-4 h-4" />
                                    Add Rate
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default AddRateModal;