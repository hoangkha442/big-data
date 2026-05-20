import { useMemo } from 'react';
import { MaterialReactTable, type MRT_ColumnDef, } from 'material-react-table';
import React from 'react';
import { Tooltip } from '@mui/material';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

const selectTable = (state: rootState) => state.tables.tables;
const isLoadingTable = (state: rootState) => state.loading['Interface'];

const themeState = (state: rootState) => state.theme.theme

const selectData = createSelector([selectTable, isLoadingTable, themeState], (tables, loading, theme) => ({
    traceTable: tables['Interface'],
    loadingState: loading,
    theme
}));

type Interface = {
    status: string;
    index: string;
    name: string;
    description: string;
    octetIn: string;
    octetOut: string;
    inbound: string;
    outbound: string;
};

const data: Interface[] = [
    {
        status: 'UP',
        index: '1',
        name: 'ethernet0',
        description: 'Ethernet0',
        octetIn: '1.76G',
        octetOut: '208k',
        inbound: '4.47k',
        outbound: '0',
    },
    {
        status: 'UP',
        index: '2',
        name: 'serial0',
        description: 'Serial0',
        octetIn: '518k',
        octetOut: '0',
        inbound: '1',
        outbound: '0',
    },
    {
        status: 'UP',
        index: '3',
        name: 'serial1',
        description: 'Serial1',
        octetIn: '0',
        octetOut: '0',
        inbound: '0',
        outbound: '0',
    },
    {
        status: 'UP',
        index: '4',
        name: 'null0',
        description: 'Null0',
        octetIn: '0',
        octetOut: '0',
        inbound: '0',
        outbound: '0',
    },
];


const InterfaceTable = () => {

    const columns = useMemo<MRT_ColumnDef<Interface>[]>(
        () => [

            {
                accessorKey: 'status',
                header: 'STATUS',
                size: 10,
                Cell: ({ cell }) => {
                    return (
                        <Tooltip title={cell.getValue<string>()}>
                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <div style={{ backgroundColor: '#33B864', color: '#FFFFFF', borderRadius: '10%', textAlign: 'center', width: '30%' }}>
                                    UP
                                </div>
                            </div>

                        </Tooltip>
                    );
                }
            },
            {
                accessorKey: 'index',
                header: 'INDEX',
                size: 10,
            },
            {
                accessorKey: 'name',
                header: 'NAME',
                size: 10,
            },
            {
                accessorKey: 'description',
                header: 'DESCRIPTION',
                size: 10,
            },
            {
                accessorKey: 'octetIn',
                header: 'OCTETS IN',
                size: 10,
            },
            {
                accessorKey: 'octetOut',
                header: 'OCTETS OUT',
                size: 10,
            },
            {
                accessorKey: 'inbound',
                header: 'INBOUND ERRORS',
                size: 10,
            },
            {
                accessorKey: 'outbound',
                header: 'OUTBOUND ERRORS',
                size: 10,
            },
        ],
        [],
    );

    return (
        <MaterialReactTable
            columns={columns}
            data={data}
            initialState={{
                showColumnFilters: true, showGlobalFilter: true
            }}
            enableColumnActions={false}
            enableColumnFilters={false}
            muiTableBodyCellProps={{
                align: 'center',
                sx: {
                    p: '0px',
                    fontSize: '12px',
                    borderRight: '1px solid rgba(224,224,224,1)'
                },
            }}
            muiTableHeadCellProps={{
                align: 'center',
                sx: {
                    p: '0px',
                    fontSize: '14px',
                    borderRight: '1px solid rgba(224,224,224,1)'
                },
            }}
            muiTableBodyRowProps={{
                sx: {
                    height: '10px',
                },
            }}
            enableDensityToggle={false}
            enableTopToolbar={false}
            enableColumnFilterModes={false}
            enableBottomToolbar={false}
        />
    );
};

export default InterfaceTable;
