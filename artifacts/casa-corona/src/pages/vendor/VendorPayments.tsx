import { Receipt } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const payments = [
  { date: "Jun 1, 2026", type: "Subscription", amount: 15000, status: "paid", ref: "PAY-20260601-001" },
  { date: "Jun 1, 2026", type: "Featured Listing", amount: 8000, status: "paid", ref: "PAY-20260601-002" },
  { date: "May 1, 2026", type: "Subscription", amount: 15000, status: "paid", ref: "PAY-20260501-001" },
  { date: "May 1, 2026", type: "Featured Listing", amount: 8000, status: "paid", ref: "PAY-20260501-002" },
  { date: "Apr 1, 2026", type: "Subscription", amount: 15000, status: "paid", ref: "PAY-20260401-001" },
  { date: "Mar 15, 2026", type: "Registration Fee", amount: 5000, status: "paid", ref: "PAY-20260315-001" },
];

export default function VendorPayments() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-serif font-bold mb-1">Payment History</h1>
      <p className="text-muted-foreground mb-8">A record of all payments made to Casa Corona.</p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Paid", value: "₦81,000" },
          { label: "This Month", value: "₦23,000" },
          { label: "Transactions", value: "6" },
        ].map(({ label, value }) => (
          <div key={label} className="bg-card border rounded-2xl p-5">
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-muted-foreground mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {payments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Receipt size={28} className="text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-1">No payments yet</h3>
        </div>
      ) : (
        <div className="bg-card border rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/40">
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Date</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Type</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Reference</th>
                <th className="text-right font-medium text-muted-foreground px-5 py-3">Amount</th>
                <th className="text-center font-medium text-muted-foreground px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p, i) => (
                <tr key={i} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3 text-muted-foreground">{p.date}</td>
                  <td className="px-5 py-3 font-medium">{p.type}</td>
                  <td className="px-5 py-3 text-muted-foreground font-mono text-xs">{p.ref}</td>
                  <td className="px-5 py-3 text-right font-semibold">₦{p.amount.toLocaleString()}</td>
                  <td className="px-5 py-3 text-center">
                    <Badge className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-0 text-xs">
                      Paid
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
