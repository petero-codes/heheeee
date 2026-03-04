export class DocumentService {
    /**
     * Generate synthetic bank transactions based on density and opening balance.
     * Uses real-time temporal logic for dates.
     */
    static generateTransactions(openingBalance: number, density: 'low' | 'medium' | 'high'): any[] {
        const transactions: any[] = [];
        let currentBalance = openingBalance;
        const count = density === 'high' ? 50 : (density === 'medium' ? 25 : 10);

        const now = new Date();
        const merchants = [
            { name: 'Amazon.com', type: 'DEBIT', category: 'Shopping' },
            { name: 'Starbucks Coffee', type: 'DEBIT', category: 'Food' },
            { name: 'Apple.com/Bill', type: 'DEBIT', category: 'Services' },
            { name: 'Shell Oil', type: 'DEBIT', category: 'Transport' },
            { name: 'Payroll / Direct Deposit', type: 'CREDIT', category: 'Income' },
            { name: 'Uber Technologies', type: 'DEBIT', category: 'Transport' },
            { name: 'Netflix.com', type: 'DEBIT', category: 'Services' },
            { name: 'Walmart Store', type: 'DEBIT', category: 'Groceries' }
        ];

        for (let i = 0; i < count; i++) {
            const merchant = merchants[Math.floor(Math.random() * merchants.length)];
            const amount = merchant.type === 'CREDIT'
                ? (500 + Math.random() * 2000)
                : (5 + Math.random() * 150);

            // Generate dates going backwards from "now"
            const date = new Date(now.getTime() - (i * 1.5 * 24 * 60 * 60 * 1000));

            if (merchant.type === 'CREDIT') {
                currentBalance += amount;
            } else {
                currentBalance -= amount;
            }

            transactions.push({
                date: date.toISOString().split('T')[0],
                description: merchant.name,
                category: merchant.category,
                type: merchant.type,
                amount: amount.toFixed(2),
                balance: currentBalance.toFixed(2)
            });
        }

        return transactions;
    }

    static generateBankStatement(data: any): any {
        const openingBalance = parseFloat(data.openingBalance?.replace(/[^0-9.]/g, '') || '0');
        const transactions = this.generateTransactions(openingBalance, data.density || 'medium');

        return {
            institution: data.institution || 'JPMorgan Chase',
            accountHolder: data.accountHolder || 'John Doe',
            accountNumber: data.accountNumber || 'X-4921',
            address: data.address || '123 Main St, City, ST',
            date: new Date().toISOString().split('T')[0],
            openingBalance: openingBalance.toFixed(2),
            closingBalance: transactions[0]?.balance || openingBalance.toFixed(2),
            transactions: transactions.reverse() // Sort chronologically
        };
    }

    static generateUtilityBill(data: any): any {
        const types = ['Electric', 'Water', 'Gas', 'Internet'];
        const type = data.providerType || types[Math.floor(Math.random() * types.length)];
        const amount = (50 + Math.random() * 200).toFixed(2);
        const duedate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

        return {
            provider: data.provider || `${type} Utility Co.`,
            accountHolder: data.accountHolder || 'John Doe',
            accountNumber: data.accountNumber || 'U-882193',
            address: data.address || '123 Main St, City, ST',
            billDate: new Date().toISOString().split('T')[0],
            dueDate: duedate,
            amount: amount,
            usage: (Math.random() * 500).toFixed(1) + (type === 'Internet' ? ' GB' : ' Units'),
            status: 'UNPAID'
        };
    }
}
