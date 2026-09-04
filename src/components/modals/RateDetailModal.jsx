import React from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    DollarSign,
    Tag,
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
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import StatusBadge from '@/components/common/StatusBadge';

const RateDetailModal = ({ open, onOpenChange, rateData }) => {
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

    if (!rateData) return null;

    const statusConfig = getStatusColor(rateData.is_active);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="!max-w-2xl w-full max-h-[90vh] overflow-hidden p-0 flex flex-col">
                {/* Header */}
                <DialogHeader className="px-6 py-4 border-b flex-shrink-0 bg-gradient-to-r from-primary/5 to-primary/10">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-xl bg-primary/10">
                                {getRateTypeIcon(rateData.rate_type)}
                            </div>
                            <div>
                                <DialogTitle className="text-xl font-bold flex items-center gap-3">
                                    Rate Details
                                    <Badge className={cn("text-xs font-medium", statusConfig.color)}>
                                        <span className="flex items-center gap-1">
                                            {statusConfig.icon}
                                            {statusConfig.label}
                                        </span>
                                    </Badge>
                                </DialogTitle>
                                <DialogDescription className="text-sm text-muted-foreground mt-1">
                                    Rate ID: #{rateData.id}
                                    {rateData.created_at && ` • Created: ${formatDate(rateData.created_at)}`}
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
                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                        <Card className="p-4 bg-muted/30">
                            <p className="text-xs text-muted-foreground">Rate Title</p>
                            <p className="text-lg font-semibold truncate">{rateData.title}</p>
                        </Card>
                        <Card className="p-4 bg-muted/30">
                            <p className="text-xs text-muted-foreground">Amount</p>
                            <p className="text-2xl font-bold text-primary">{formatCurrency(rateData.amount)}</p>
                        </Card>
                        <Card className="p-4 bg-muted/30">
                            <p className="text-xs text-muted-foreground">Rate Type</p>
                            <div className="flex items-center gap-2 mt-1">
                                {getRateTypeIcon(rateData.rate_type)}
                                <p className="text-sm font-medium capitalize">
                                    {getRateTypeLabel(rateData.rate_type)}
                                </p>
                            </div>
                        </Card>
                    </div>

                    {/* Rate Information */}
                    <Card className="p-4 mb-6">
                        <h4 className="font-medium mb-4 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-primary" />
                            Rate Information
                        </h4>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center p-2 rounded-lg bg-muted/20">
                                <span className="text-sm text-muted-foreground">Rate ID</span>
                                <span className="text-sm font-mono font-medium">#{rateData.id}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 rounded-lg bg-muted/20">
                                <span className="text-sm text-muted-foreground">Title</span>
                                <span className="text-sm font-medium">{rateData.title}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 rounded-lg bg-muted/20">
                                <span className="text-sm text-muted-foreground">Rate Type</span>
                                <span className="text-sm font-medium capitalize">
                                    {getRateTypeLabel(rateData.rate_type)}
                                </span>
                            </div>
                            <div className="flex justify-between items-center p-2 rounded-lg bg-muted/20">
                                <span className="text-sm text-muted-foreground">Amount</span>
                                <span className="text-sm font-bold text-primary">
                                    {formatCurrency(rateData.amount)}
                                </span>
                            </div>
                            <div className="flex justify-between items-center p-2 rounded-lg bg-muted/20">
                                <span className="text-sm text-muted-foreground">Status</span>
                                <Badge className={cn("text-xs", statusConfig.color)}>
                                    {statusConfig.label}
                                </Badge>
                            </div>
                            {rateData.created_at && (
                                <div className="flex justify-between items-center p-2 rounded-lg bg-muted/20">
                                    <span className="text-sm text-muted-foreground">Created At</span>
                                    <span className="text-sm font-medium">{formatDate(rateData.created_at)}</span>
                                </div>
                            )}
                            {rateData.updated_at && (
                                <div className="flex justify-between items-center p-2 rounded-lg bg-muted/20">
                                    <span className="text-sm text-muted-foreground">Last Updated</span>
                                    <span className="text-sm font-medium">{formatDate(rateData.updated_at)}</span>
                                </div>
                            )}
                        </div>
                    </Card>

                    {/* Rate Usage Information */}
                    <Card className="p-4">
                        <h4 className="font-medium mb-3 flex items-center gap-2">
                            <Activity className="w-4 h-4 text-primary" />
                            Usage Information
                        </h4>
                        <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <AlertCircle className="w-4 h-4" />
                                <span>
                                    {rateData.is_active
                                        ? 'This rate is currently active and can be applied to new transactions.'
                                        : 'This rate is currently inactive and cannot be applied to new transactions.'}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Tag className="w-4 h-4" />
                                <span>
                                    Rate type: <span className="font-medium capitalize">{getRateTypeLabel(rateData.rate_type)}</span>
                                </span>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Footer */}
                <div className="px-6 py-3 border-t flex-shrink-0 flex items-center justify-between bg-muted/10">
                    <div className="text-xs text-muted-foreground">
                        <span className="font-medium">Rate ID:</span> #{rateData.id}
                        <span className="mx-2">•</span>
                        <span className="font-medium">Type:</span>
                        <span className="ml-1 capitalize">{getRateTypeLabel(rateData.rate_type)}</span>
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
                            onClick={() => onOpenChange(false)}
                        >
                            Close
                        </Button>
                        <Button
                            size="sm"
                            className="gap-2"
                            onClick={() => {
                                // Handle edit action - you can pass an onEdit prop
                                console.log('Edit rate:', rateData.id);
                            }}
                        >
                            <Edit className="w-4 h-4" />
                            Edit Rate
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default RateDetailModal;