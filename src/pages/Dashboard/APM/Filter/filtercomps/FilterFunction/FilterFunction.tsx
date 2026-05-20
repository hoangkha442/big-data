import { SelectProps } from "antd";
import { DefaultOptionType } from "antd/es/select";
import { DataNode } from "antd/es/tree";
import React from "react";
import { FaDatabase, FaGlobe, FaLayerGroup } from "react-icons/fa";
import { HiServer } from "react-icons/hi";
import { PiStack, PiWebhooksLogoBold } from "react-icons/pi";
import { LanguageSelection } from "@pigdata/store/langueModel";
import { ServiceType } from "../../../Map/TransformData";

export const calculateFilterData = (serviceType: ServiceType[], language: LanguageSelection): {
    mapTree: {};
    serviceTree: DataNode[];
    typeTree: DataNode[];
    dataOptions: DefaultOptionType[];
    defaultSelect: string[];
    defaultTypeSelect: string[];
} => {
    const uniqueElementsSet = new Set<string>();
    const currentServiceTree: DataNode[] = [];
    const currentTypeTree: DataNode[] = [];
    const options: SelectProps['options'] = [];
    const typeOptions: SelectProps['options'] = []
    const defaultSelect: string[] = [];
    const defaultTypeSelect: string[] = [];
    const currentMap: { [key: string]: string } = {}
    for (let i = 0; i < serviceType.length; i++) {
        currentMap[serviceType[i].service_name] = serviceType[i].type_service
        options.push({
            label: serviceType[i].service_name.toString(),
            value: serviceType[i].service_name.toString(),
        });
        const thisDataTree: DataNode = {
            title: serviceType[i].service_name.toString(),
            key: serviceType[i].service_name.toString(),
        }
        currentServiceTree.push(thisDataTree)
        defaultSelect.push(serviceType[i].service_name.toString(),)
        const currentElement = serviceType[i].type_service.toString();

        if (!uniqueElementsSet.has(currentElement)) {
            uniqueElementsSet.add(currentElement);
            defaultTypeSelect.push(currentElement)
            // Add the unique element to the options array
            typeOptions.push({
                label: currentElement,
                value: currentElement,

            });
            const elementMappings: { [key: string]: JSX.Element } = {
                'Database': <div style={{ display: 'flex', alignItems: 'center' }}> <div style={{ width: 22, height: 22, paddingRight: 5, display: 'flex', alignItems: 'center' }}> <FaDatabase size={16} /></div> <div>Database</div>  </div>,
                'Queue': <div style={{ display: 'flex', alignItems: 'center' }}><div style={{ width: 22, height: 22, paddingRight: 5, display: 'flex', alignItems: 'center' }}><FaLayerGroup size={16} /> </div> <div>Queue </div>  </div>,
                'Web': <div style={{ display: 'flex', alignItems: 'center' }}><div style={{ width: 22, height: 22, paddingRight: 5, display: 'flex', alignItems: 'center' }}><FaGlobe size={16} /> </div> <div> Web</div> </div>,
                'Backend': <div style={{ display: 'flex', alignItems: 'center' }}><div style={{ width: 22, height: 22, paddingRight: 5, display: 'flex', alignItems: 'center' }}><HiServer size={16} /> </div> <div> Backend</div> </div>,
                'Cache': <div style={{ display: 'flex', alignItems: 'center' }}><div style={{ width: 22, height: 22, paddingRight: 5, display: 'flex', alignItems: 'center' }}><PiStack size={16} /></div> <div> Cache</div> </div>,
                'default': <div style={{ display: 'flex', alignItems: 'center' }}><div style={{ width: 22, height: 22, paddingRight: 5, display: 'flex', alignItems: 'center' }}><PiWebhooksLogoBold size={16} /> </div> <div> {currentElement}</div></div>,
            };

            const titleElement = elementMappings[currentElement] || elementMappings['default'];

            const thisDataType: DataNode = {
                title: titleElement,
                key: currentElement
            };
            currentTypeTree.push(thisDataType)
        }
    }
    Array.from(uniqueElementsSet).forEach((item) => {
        currentMap[item] = item
    })

    const filterService: DataNode[] = [
        {
            title: language === 'EN' ? 'Service List' : 'Danh sách dịch vụ',
            key: 'ServiceList',
            children: currentServiceTree,
            disableCheckbox: true,
            checkable: false
        }
    ]
    const filterType: DataNode[] = [
        {
            title: language === 'EN' ? 'Service Type' : 'Loại dịch vụ',
            key: 'TypeList',
            children: currentTypeTree,
            disableCheckbox: true,
            checkable: false
        }
    ]

    const dataOptions: SelectProps['options'] =
        [
            {
                label: 'Service',
                options: options
            },
            {
                label: 'Type',
                options: typeOptions
            }
        ]

    const result = {
        mapTree: currentMap,
        serviceTree: filterService,
        typeTree: filterType,
        dataOptions: dataOptions,
        defaultSelect: defaultSelect,
        defaultTypeSelect: defaultTypeSelect
    }
    return result
}