import React from 'react';
import { format } from 'date-fns';
import { ArrowUpRight, ArrowDownLeft, Plus, Minus, RotateCcw, Gift } from 'lucide-react';
import { cn } from '../../../utils/cn';

const TransactionHistory = ({ transactions = [] }) => {
  const getTransactionIcon = (type) => {
    switch (type) {
      case 'purchase':
        return <Plus className="w-4 h-4" />;
      case 'deduction':
        return <Minus className="w-4 h-4" />;
      case 'refund':
        return <RotateCcw className="w-4 h-4" />;
      case 'bonus':
        return <Gift className="w-4 h-4" />;
      default:
        return <ArrowUpRight className="w-4 h-4" />;
    }
  };

  const getTransactionColor = (type) => {
    switch (type) {
      case 'purchase':
        return 'text-green-600 bg-green-100';
      case 'deduction':
        return 'text-red-600 bg-red-100';
      case 'refund':
        return 'text-blue-600 bg-blue-100';
      case 'bonus':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getTransactionDescription = (transaction) => {
    switch (transaction?.transaction_type) {
      case 'purchase':
        return `Purchased ${transaction?.pricing_plans?.name || 'coin package'}`;
      case 'deduction':
        return 'Chat session cost';
      case 'refund':
        return 'Refund processed';
      case 'bonus':
        return 'Bonus coins added';
      default:
        return 'Transaction';
    }
  };

  const getAmountDisplay = (transaction) => {
    const amount = transaction?.amount || 0;
    const isPositive = amount > 0;
    
    return (
      <div className={cn(
        "flex items-center gap-1 font-semibold",
        isPositive ? "text-green-600" : "text-red-600"
      )}>
        {isPositive ? (
          <ArrowUpRight className="w-4 h-4" />
        ) : (
          <ArrowDownLeft className="w-4 h-4" />
        )}
        {Math.abs(amount)} coins
      </div>
    );
  };

  const getTransactionsByMonth = () => {
    const grouped = {};
    
    transactions?.forEach(transaction => {
      const date = new Date(transaction?.created_at);
      const monthKey = format(date, 'yyyy-MM');
      const monthName = format(date, 'MMMM yyyy');
      
      if (!grouped?.[monthKey]) {
        grouped[monthKey] = {
          name: monthName,
          transactions: []
        };
      }
      
      grouped?.[monthKey]?.transactions?.push(transaction);
    });

    return Object.entries(grouped)?.sort(([a], [b]) => b?.localeCompare(a))?.map(([key, value]) => value);
  };

  const groupedTransactions = getTransactionsByMonth();

  if (!transactions?.length) {
    return (
      <div className="bg-surface border border-border rounded-xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <ArrowUpRight className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No Transactions Yet</h3>
        <p className="text-muted-foreground">
          Your transaction history will appear here once you start using coins or purchasing plans.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Transaction History</h2>
      <div className="space-y-6">
        {groupedTransactions?.map((monthGroup, monthIndex) => (
          <div key={monthIndex} className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
              {monthGroup?.name}
            </h3>
            
            <div className="bg-surface border border-border rounded-xl overflow-hidden">
              <div className="divide-y divide-border">
                {monthGroup?.transactions?.map((transaction, index) => (
                  <div key={transaction?.id || index} className="p-4 hover:bg-primary/5 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center",
                          getTransactionColor(transaction?.transaction_type)
                        )}>
                          {getTransactionIcon(transaction?.transaction_type)}
                        </div>
                        
                        <div>
                          <p className="font-medium text-foreground">
                            {getTransactionDescription(transaction)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {format(new Date(transaction?.created_at), 'MMM dd, yyyy • h:mm a')}
                          </p>
                          {transaction?.status && (
                            <span className={cn(
                              "inline-block text-xs px-2 py-1 rounded-full mt-1",
                              transaction?.status === 'completed' ? 'bg-green-100 text-green-800' :
                              transaction?.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              transaction?.status === 'failed'? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                            )}>
                              {transaction?.status}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        {getAmountDisplay(transaction)}
                        {transaction?.stripe_payment_intent && (
                          <p className="text-xs text-muted-foreground mt-1">
                            ID: {transaction?.stripe_payment_intent?.slice(-8)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionHistory;