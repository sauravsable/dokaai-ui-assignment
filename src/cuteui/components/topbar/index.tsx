'use client';

import { AiOutlinePlus } from 'react-icons/ai';
import { Search } from '@/cuteui/components/searchbar';
import { useRouter } from 'next/navigation';
import { FaBell } from 'react-icons/fa';

export const Topbar = () => {
  const router = useRouter();
  return (
    <div>
      <div className="flex justify-between items-center p-4 border-b bg-white">
        <h1 className="font-medium text-lg flex items-center gap-2 text-black">
          <span className="bg-green-100 text-green-600 p-1 rounded">📊</span>
          Action flow
        </h1>
        <div className="flex items-center gap-3">
          <FaBell className=" w-6 h-6 text-gray-600" />
          <div className="w-8 h-8 rounded-full bg-gray-300"></div>
        </div>
      </div>

      <div className="flex justify-between px-4 my-4">
        <Search placeholderText={'Search Flow'} shape="circle" />
        <button
          className="py-2 px-3 border border-green-500 text-black rounded hover:bg-green-600 hover:text-white"
          onClick={() => router.push('/new-flow')}
        >
          <AiOutlinePlus />
        </button>
      </div>
    </div>
  );
};
