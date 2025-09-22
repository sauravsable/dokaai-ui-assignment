'use client';

import { useParams, useRouter } from 'next/navigation';

const FlowPage = () => {
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const goHome = () => router.push('/');

  return (
    <div>
      Flow ID: {id}
      <button onClick={goHome}>Go Home</button>
    </div>
  );
};

export default FlowPage;
