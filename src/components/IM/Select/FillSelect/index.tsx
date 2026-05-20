// libraries
import React from 'react'

// Ant Design
import { Select } from 'antd'

// Components
import { Text } from '@pigdata/components/Text'

// Store
import { useSelector } from 'react-redux'
import { rootState } from '@pigdata/store/store'

type Props = {
    currentFilter: string,
    availableTags: string[],
    availableIps: string[]
}

export const FillSelect = ({ currentFilter, availableTags, availableIps }: Props) => {
    const theme = useSelector((state: rootState) => state.theme.theme)

    return (
        <>
            <div className='flex gap-2 items-center' >
                <Text bold size={16} className={`${theme === 'dark' ? 'text-dark-color' : 'text-light-color'}`}>Fill</Text>
                <div>
                    <Select
                        style={{ width: 100, height: 30 }}

                        showSearch

                        options={currentFilter === '' ?
                            [
                                {
                                    value: 'tags',
                                    label: 'Tags'
                                },
                                {
                                    value: 'ip',
                                    label: 'IP'
                                }
                            ] : (currentFilter === 'tags' ? availableTags.map((item) => {
                                return {
                                    value: item,
                                    label: item
                                }

                            }) : availableIps.map((item) => {
                                return {
                                    value: item,
                                    label: item
                                }
                            }))
                        }

                        autoFocus
                        placeholder="None"
                        optionFilterProp="children"
                        filterOption={(input, option) => (option?.label.toUpperCase() ?? '').includes(input.toUpperCase())}
                        filterSort={(optionA, optionB) =>
                            (optionA?.label ?? '').toLowerCase().localeCompare((optionB?.label ?? '').toLowerCase())
                        }
                    />
                    <Select
                        style={{ width: 70, height: 30 }}
                        autoFocus
                        defaultValue={'avg'}
                        optionFilterProp="children"
                        filterOption={(input, option) => (option?.label.toUpperCase() ?? '').includes(input.toUpperCase())}
                        filterSort={(optionA, optionB) =>
                            (optionA?.label ?? '').toLowerCase().localeCompare((optionB?.label ?? '').toLowerCase())
                        }
                        options={[{ value: 'avg', label: 'avg' }]}
                    />
                </div>

            </div>
            {/* <div className='flex gap-2' >
                <Text bold >Size</Text>
                <div>
                    <Select
                        style={{ width: 100, height: 30 }}

                        showSearch

                        options={currentFilter === '' ?
                            [
                                {
                                    value: 'tags',
                                    label: 'Tags'
                                },
                                {
                                    value: 'ip',
                                    label: 'IP'
                                }
                            ] : (currentFilter === 'tags' ? availableTags.map((item) => {
                                return {
                                    value: item,
                                    label: item
                                }

                            }) : availableIps.map((item) => {
                                return {
                                    value: item,
                                    label: item
                                }
                            }))
                        }
                        autoFocus
                        placeholder="None"
                        optionFilterProp="children"
                        filterOption={(input, option) => (option?.label.toUpperCase() ?? '').includes(input.toUpperCase())}
                        filterSort={(optionA, optionB) =>
                            (optionA?.label ?? '').toLowerCase().localeCompare((optionB?.label ?? '').toLowerCase())
                        }
                    />
                    <Select
                        style={{ width: 70, height: 30 }}
                        autoFocus
                        defaultValue={'avg'}
                        optionFilterProp="children"
                        filterOption={(input, option) => (option?.label.toUpperCase() ?? '').includes(input.toUpperCase())}
                        filterSort={(optionA, optionB) =>
                            (optionA?.label ?? '').toLowerCase().localeCompare((optionB?.label ?? '').toLowerCase())
                        }
                        options={[{ value: 'avg', label: 'avg' }]}
                    />
                </div>

            </div> */}
        </>
    )
}

export default FillSelect