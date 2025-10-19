import IncomeItem from './IncomeItem.jsx';

export default function IncomeList({ incomes, fetchIncomes }) {
  return (
    <div>
      {incomes.map(income => (
        <IncomeItem 
          key={income._id} 
          income={income} 
          fetchIncomes={fetchIncomes} 
        />
      ))}
    </div>
  );
}
