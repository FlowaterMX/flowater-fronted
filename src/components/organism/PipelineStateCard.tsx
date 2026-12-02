import StatCard from '../atom/StatCard';

const PipelineStateCard = () => {
  return (
    <StatCard>
      <div className='flex flex-col gap-3 relative'>
        <span className='material-symbols-rounded text-4xl! text-green-400'>
          verified_user
        </span>
        <span className='mt-3 text-xl font-bold'>Estado de la tubería</span>
        <div className='text-3xl font-bold'>
          <span className='material-symbols-outlined text-green-400 mr-2 text-2xl!'>
            check_circle
          </span>
          <span>Normal</span>
        </div>
        <span className='flex items-center gap-2 text-lg'>
          Sin anomalías detectadas
        </span>
      </div>
    </StatCard>
  );
};

export default PipelineStateCard;
