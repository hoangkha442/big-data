import { DownOutlined } from '@ant-design/icons'
import { ConfigProvider, Divider, Tree, TreeProps, Spin } from 'antd'
import React from 'react'
import { rootState } from '@pigdata/store/store'
import { createSelector } from '@reduxjs/toolkit'
import { useSelector } from 'react-redux'
import { ThemeMode } from '@pigdata/store/themeSlice'
import { useSignals } from '@preact/signals-react/runtime'
import { THEME_COLOR_GREEN_2, THEME_COLOR_GREEN_5 } from '@pigdata/constants/ThemeConstant'
import { DataNode } from 'antd/es/tree'
import { StateSetter } from '../FilterTable'



type Props = {
  theme: ThemeMode,
  checkedKeyTree: StateSetter<string[]>,
  checkedTypeKeyTree: StateSetter<string[]>,
  defaultCheckedKey: StateSetter<string[]>,
  defaultCheckedTypeKey: StateSetter<string[]>,
  treeData: StateSetter<DataNode[]>,
  typeTreeData: StateSetter<DataNode[]>,
  isLoading: StateSetter<boolean>
}

const languageState = (state: rootState) => state.language.selectedLanguage
const selectData = createSelector([languageState], (language) => ({
  language
}));



const FilterService = ({ theme, checkedKeyTree, checkedTypeKeyTree, defaultCheckedKey, defaultCheckedTypeKey, treeData, typeTreeData, isLoading }: Props) => {
  const { language } = useSelector(selectData);
  
  const onSelect: TreeProps['onSelect'] = (selectedKeys, info) => {
    if (selectedKeys.length > 0) {
      checkedKeyTree.setValue(selectedKeys.map((item) => item.toString()))
    } else {
      checkedKeyTree.setValue(defaultCheckedKey.value)
    }
  };
  const onTypeSelect: TreeProps['onSelect'] = (selectedKeys, info) => {
    if (selectedKeys.length > 0) {
      checkedTypeKeyTree.setValue(selectedKeys.map((item) => item.toString())) 
    } else {
      checkedTypeKeyTree.value = defaultCheckedTypeKey.value
    }
  }

  const onCheck: TreeProps['onCheck'] = (checkedKeys, info) => {
    if (Array.isArray(checkedKeys)) {
      checkedKeyTree.setValue(checkedKeys.map((item) => item.toString()))
    }
  }

  const onCheckType: TreeProps['onCheck'] = (checkedKeys, info) => {
    if (Array.isArray(checkedKeys)) {
      checkedTypeKeyTree.setValue(checkedKeys.map((item) => item.toString())) 
    }
  }
  return (
    <>
      {language === 'EN' ? (<div style={{color: theme === 'dark' ? 'whitesmoke' : 'black'}}>Filter Service</div>) : (<div>Phân loại dịch vụ</div>)}
      {!isLoading.value ? (
        treeData.value.length > 0 ? (
          <div style={{ width: '100%', height: '100%' }}>
            <ConfigProvider
              theme={{
                components: {
                  Tree: {
                    nodeSelectedBg: THEME_COLOR_GREEN_5,
                    directoryNodeSelectedBg: THEME_COLOR_GREEN_5
                  },

                },
                token: {
                  colorPrimary: THEME_COLOR_GREEN_5
                }
              }}
            >
              <Tree
                defaultExpandAll
                style={{
                  backgroundColor: theme === 'dark' ? '#10141c' : '#ffffff',
                  color: theme === 'dark' ? '#ffffff' : '#10141c',
                  width: '100%',
                }}
                checkable
                height={300}
                showLine
                switcherIcon={<DownOutlined />}
                onSelect={onSelect}
                onCheck={onCheck}
                treeData={treeData.value}
                checkedKeys={checkedKeyTree.value}
              />
              <Divider style={{ borderBlockStart: `1px solid ${theme === 'dark' ? THEME_COLOR_GREEN_5 : THEME_COLOR_GREEN_2}`, marginTop: '10px', marginBottom: '10px' }} />
              <Tree
                defaultExpandAll
                style={{
                  backgroundColor: theme === 'dark' ? '#10141c' : '#ffffff',
                  color: theme === 'dark' ? '#ffffff' : '#10141c',
                  width: '100%',
                }}
                checkable
                height={300}
                showLine
                switcherIcon={<DownOutlined />}
                onSelect={onTypeSelect}
                onCheck={onCheckType}
                treeData={typeTreeData.value}
                checkedKeys={checkedTypeKeyTree.value}
              />
            </ConfigProvider>
          </div>
        ) : (
          language === 'EN' ? (<div>No Data found</div>) : (<div>Không có dữ liệu</div>)
        )
      ) : (
        <div
          style={{
            width: '100%',
            height: '200px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Spin />
        </div>
      )}
    </>
  )
}

export default FilterService