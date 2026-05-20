/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-types */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect } from 'react'
import Chart1 from './Chart1';
import Chart2 from './Chart2';
import ProcessTable from './Table'
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import Checkbox from './Checkbox';

type Props = {}

const disclosures = [
    {
        title: 'Command',
        content: "If you're unhappy with your purchase, we'll refund you in full."
    },
    {
        title: 'User',
        content: "If you're unhappy with your purchase, we'll refund you in full."
    }
];

const checkboxItems = [
    { id: 'checkbox-1', label: 'Checkbox 1' },
    { id: 'checkbox-2', label: 'Checkbox 2' },
    { id: 'checkbox-3', label: 'Checkbox 3' },
    { id: 'checkbox-4', label: 'Checkbox 4' }
];

const Process = (props: Props) => {

    return (
        <div className='flex'>
            <div className=" basis-1/5  rounded-xl">
                <Disclosure as="div" className="p-2 bg-black/5" defaultOpen={true}>
                    <DisclosureButton className="flex group ">
                        <ChevronDownIcon className="size-5 fill-black group-data-[open]:rotate-180 " />
                        <span className="text-sm font-medium text-black ">
                            CONTAINERS
                        </span>
                    </DisclosureButton>

                    <DisclosurePanel className="mt-2 text-sm/5 text-black">
                        <div className="mt-2 text-sm/5 text-black">
                            {disclosures.map((item, index) => (
                                <Disclosure as="div" key={index} className="px-2 bg-white" defaultOpen={true}>
                                    {({ open }) => (
                                        <>
                                            <Disclosure.Button className="flex group">
                                                <ChevronDownIcon className={`size-5 fill-black ${open ? 'rotate-180' : ''}`} />
                                                <span className="text-sm font-medium text-black">
                                                    {item.title}
                                                </span>
                                            </Disclosure.Button>
                                            <Disclosure.Panel className="mt-2  text-black">
                                                {checkboxItems.map((item) => (
                                                    <Checkbox key={item.id} id={item.id} label={item.label} />
                                                ))}
                                            </Disclosure.Panel>
                                        </>
                                    )}
                                </Disclosure>
                            ))}
                        </div>
                    </DisclosurePanel>
                </Disclosure>
                <Disclosure as="div" className="p-2 my-2 bg-black/5" defaultOpen={true}>
                    <DisclosureButton className="flex group ">
                        <ChevronDownIcon className="size-5 fill-black group-data-[open]:rotate-180 " />
                        <span className="text-sm/6 font-medium text-black ">
                            INFRASTRUCTURE
                        </span>
                    </DisclosureButton>
                    <DisclosurePanel className="mt-2 text-sm/5 text-black">
                        If you're unhappy with your purchase, we'll refund you in full.
                    </DisclosurePanel   >
                </Disclosure>

                <Disclosure as="div" className="p-2 bg-black/5" defaultOpen={true}>
                    <DisclosureButton className="flex group ">
                        <ChevronDownIcon className="size-5 fill-black group-data-[open]:rotate-180 " />
                        <span className="text-sm/6 font-medium text-black ">
                            CORE
                        </span>
                    </DisclosureButton>
                    <DisclosurePanel className="mt-2 text-sm/5 text-black">
                        If you're unhappy with your purchase, we'll refund you in full.
                    </DisclosurePanel>
                </Disclosure>
            </div>
            <div className='basis-4/5'>
                <div className='grid grid-cols-2'>
                    <Chart1 />
                    <Chart1 />
                </div>
                <ProcessTable />
            </div>

        </div>
    )
}


export default Process


