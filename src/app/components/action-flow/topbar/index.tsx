'use client';

import { AiOutlinePlus } from 'react-icons/ai';
import { FaBell } from 'react-icons/fa';
import { Search } from '@/cuteui/components/searchbar';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useState } from 'react';

export const Topbar = () => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState('');

  return (
    <div>
      {/* Top section: title and user info */}
      <div className="flex justify-between items-center p-4 border-b-[3px] border-b-[#f5f5f5] bg-white">
        {/* Page title */}
        <h1 className="font-medium text-lg flex items-center gap-2 text-black">
          <span className="bg-green-100 text-green-600 p-1 rounded">📊</span>
          Action flow
        </h1>

        {/* User icons: notification and avatar */}
        <div className="flex items-center gap-3">
          <FaBell className="w-6 h-6 text-gray-600" />
          <Image
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&q=80&w=200&auto=format&fit=crop&crop=faces"
            alt="User avatar"
            width={20}
            height={20}
            className="h-8 w-8 rounded-full border border-slate-200"
          />
        </div>
      </div>

      {/* Bottom section: search bar and add new flow button */}
      <div className="flex justify-between px-4 my-4">
        {/* Search component with proper props */}
        <Search
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholderText="Search Flow"
          shape="circle"
          isSelected={!!searchValue}
        />

        {/* Add new flow button */}
        <button
          className="py-2 px-3 border border-green-500 text-black rounded hover:bg-green-600 hover:text-white transition-colors"
          onClick={() => router.push('/new-work-flow')}
        >
          <AiOutlinePlus size={20} />
        </button>
      </div>
    </div>
  );
};
