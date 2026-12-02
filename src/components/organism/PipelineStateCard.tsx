import { useEffect, useState } from 'react';
import StatCard from '../atom/StatCard';
import { StatCardSkeleton } from '../molecule/StatCardSkeleton';

const PipelineStateCard = () => {
  const [okState, setOkState] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const fetchUnseenAlerts = async () => {
      const resp = await fetch('http://localhost:3000/alerts/unseen');
      const data = await resp.json();

      if (data.error) {
        setReady(false);
        console.log('Error de data');
        return;
      }

      if (data.length > 0) {
        setOkState(false);
      } else {
        setOkState(true);
      }

      setReady(true);
    };

    fetchUnseenAlerts();
  }, []);

  if (!ready) return <StatCardSkeleton />;

  return (
    <StatCard>
      <div className='flex flex-col gap-3 relative'>
        <span className='material-symbols-rounded text-4xl! text-green-400'>
          verified_user
        </span>
        <span className='mt-3 text-xl font-bold'>Estado de la tubería</span>
        <div className='text-3xl font-bold'>
          {okState ? (
            <>
              <span className='material-symbols-outlined text-green-400 mr-2 text-3xl!'>
                check_circle
              </span>
              <span>Normal</span>
            </>
          ) : (
            <>
              <span className='material-symbols-outlined text-red-700 mr-2 text-3xl!'>
                warning
              </span>
              <span>Riesgo</span>
            </>
          )}
        </div>
        <span className='flex items-center gap-2 text-lg'>
          {okState ? 'Sin anomalías detectadas' : 'Tienes alertas sin revisar'}
        </span>
      </div>
    </StatCard>
  );
};

export default PipelineStateCard;
