import { useState } from 'react';
import { DownOutlined } from '@ant-design/icons';

type ServiceDropdownProps = {
  selectedService: string;
  setSelectedService: (service: string) => void;
};

export function ServiceDropdown({ selectedService, setSelectedService }: ServiceDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleDropdownClick = () => {
    setIsOpen(!isOpen);
  };

  const handleItemClick = (service: string) => {
    setSelectedService(service);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={handleDropdownClick}
        className="bg-[#EDEDED] w-[200px] h-10 rounded flex justify-between items-center px-4 text-gray-500 cursor-pointer"
      >
        <span>{selectedService}</span>
        <DownOutlined />
      </button>

      <div
        className={`transition-all ease-out duration-300 transform ${
          isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden absolute left-0 mt-2 w-48 bg-white border border-gray-300 rounded-md shadow-lg z-10`}
      >
        <ul className="py-1">
          <li
            className={`px-4 py-2 cursor-pointer hover:bg-gray-200 ${
              selectedService === 'Top Services' ? 'bg-blue-100 font-bold' : ''
            }`}
            onClick={() => handleItemClick('Top Services')}
          >
            Top Services
          </li>
          <li
            className={`px-4 py-2 cursor-pointer hover:bg-gray-200 ${
              selectedService === 'Top 3 Focus' ? 'bg-blue-100 font-bold' : ''
            }`}
            onClick={() => handleItemClick('Top 3 Focus')}
          >
            Top 3 Focus
          </li>
          <li
            className={`px-4 py-2 cursor-pointer hover:bg-gray-200 ${
              selectedService === 'Manual Comparison' ? 'bg-blue-100 font-bold' : ''
            }`}
            onClick={() => handleItemClick('Manual Comparison')}
          >
            Manual Comparison
          </li>
        </ul>
      </div>
    </div>
  );
}
