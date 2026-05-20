import { Dispatch, ForwardedRef, SetStateAction, forwardRef, memo, useCallback, useEffect, useImperativeHandle, useMemo, useState } from 'react'

import { FlamechartDetailView } from './FlameChartDetailView'
import { Hovertip } from './hovertip'
// import SplitView from './SplitView'
// import SplitView from './SplitView'
import { CallTreeNodeTooltip } from './tooltip/calltreenode-tooltip'
import { NetworkTreeNodeTooltip } from './tooltip/networktreenode-tooltip'
import { PerfseeFlamechartTooltip } from './tooltip/perfsee-flamechart-tooltip'
import { renderTimingNameTooltip } from './tooltip/timing-tooltip'
import { TimingTreeNodeTooltip } from './tooltip/timingnode-tooltip'
import { rootState } from '@pigdata/store/store'
import { createSelector } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import Split from 'react-split'
import ReactDOM from 'react-dom/client'
import SpanDetails from '@pigdata/pages/Dashboard/APM/Trace/SpanDetails'
import React from 'react'
import Tree, { DataNode } from 'antd/es/tree'
import { DownOutlined } from '@ant-design/icons'
import { ConfigProvider } from 'antd'
import { CallTreeNode, Frame } from './lib/profile'
import { Flamechart, FlamechartFrame } from './lib/flamechart'
import { FlamechartBindingManager } from './flamechart-binding-manager'
import { Theme, lightTheme } from './themes/theme'
import { Timing } from './lib/timing'
import { FlamechartImage } from './lib/flamechart-image'
import { FlamechartView } from './flamechart-view'
import { TimingFrame } from './lib/timing-profile'
import { NetworkFrame } from './lib/network-profile'
import { PerfseeFrame } from './lib/perfsee-profile'
import { Vec2 } from './lib/math'
import { ProfileServiceSearchEngine } from './lib/profile-search'
import { setSpanState } from '@pigdata/store/spanModel'
import { setHostnameState } from '@pigdata/store/hostnameModel'


// const SplitViewDefaultGrow = [1, 0]
// const SplitViewDefaultShrink = [1, 1]
// const SplitViewDefaultSize = [150, 0]
// const SplitViewMinSize = [150, 150]
// const SplitViewMaxSize = [Infinity, Infinity]
// const SplitViewMaxSizeNoDetailView = [Infinity, 0]
// const SplitViewMinSizeNoDetailView = [150, 0]

const GutterComponent = ({ theme }) => {
  // Define styles based on the theme prop
  const spanStyleDark = {
    '--text-color': '#3b3b3b'
  } as React.CSSProperties
  const spanStyleLight = {
    '--text-color': '#d8d8d8'
  } as React.CSSProperties

  // Return a div with the appropriate style and className
  return (
    <div
      className='gutter gutter-vertical'
      style={theme === 'dark' ? spanStyleDark : spanStyleLight}
    >
    </div>
  );
};

const themeState = (state: rootState) => state.theme.theme
const selectSpanId = (state: rootState) => state.span;

const selectData = createSelector(
  [themeState, selectSpanId],
  (theme, span) => ({
    themeMode: theme,
    span: span
  })
);

export type FlamechartDblclickCallback = (dblclick: {
  node: CallTreeNode
  event: MouseEvent
  preventDefault: () => void
}) => void

export interface FocusProps {
  key: string
}




export interface FlamechartViewProps {
  flamechart: Flamechart
  typeProfile: DataNode[]
  bindingManager?: FlamechartBindingManager
  theme?: Theme
  onOpenFile?: (frame: Frame) => void
  onSelectFrame?: (frame: FlamechartFrame | null) => void
  timings?: Timing[]
  images?: FlamechartImage[]
  initialLeft?: number
  initialRight?: number
  disableDetailView?: boolean
  disableTimeIndicators?: boolean
  disableTimelineCursor?: boolean
  disableTooltip?: boolean
  width: number
  height: number
  topPadding?: number
  bottomTimingLabels?: boolean
  bottomPadding?: number
  hiddenFrameLabels?: boolean
  minLeft?: number
  maxRight?: number
  style?: React.CSSProperties
  renderTooltip?: (frame: FlamechartFrame, flamechart: Flamechart, theme: Theme) => React.ReactNode
  renderTimingTooltip?: (timing: Timing, flamechart: Flamechart, theme: Theme) => React.ReactNode
  onClickTiming?: (click: { timing: Timing; event: MouseEvent } | null) => void
  setSelectedFrame: Dispatch<SetStateAction<FlamechartFrame>>
  selectedFrame?: FlamechartFrame | null
}

export type FlamechartViewContainerRef = FlamechartView | undefined

export const FlamechartViewContainer = memo(
  forwardRef(
    (
      {
        flamechart,
        typeProfile,
        bindingManager,
        theme = lightTheme,
        onOpenFile,
        onSelectFrame,
        timings,
        images,
        initialLeft,
        initialRight,
        width,
        height,
        topPadding,
        bottomTimingLabels,
        bottomPadding,
        hiddenFrameLabels,
        minLeft,
        maxRight,
        disableDetailView,
        disableTimeIndicators,
        disableTimelineCursor,
        disableTooltip,
        style,
        renderTooltip,
        renderTimingTooltip,
        onClickTiming,
        setSelectedFrame,
        selectedFrame,
      }: FlamechartViewProps,
      ref: ForwardedRef<FlamechartViewContainerRef>,
    ) => {
      const [hoverFrame, onFrameHover] = useState<{ frame: FlamechartFrame; event: MouseEvent } | null>(null)
      const [hoverTiming, onTimingHover] = useState<{ timing: Timing; event: MouseEvent } | null>(null)
      const [externalHoverFrame, onExternalHoverFrame] = useState<FlamechartFrame | null>(null)
      const [flamechartContainer, setFlamechartContainer] = useState<HTMLDivElement | null>(null)
      const { themeMode, span } = useSelector(selectData);
      const [selectedNode, setSelectedNode] = useState<string[]>([])
      const [selectResult, setSelectResult] = useState<ProfileServiceSearchEngine | null>(null)

      const dispatch = useDispatch()
      // const [splitSize, setSplitSize] = useState<number[]>([100, 100])
      const [view, setView] = useState<FlamechartView>()

      useImperativeHandle(ref, () => view, [view])


      React.useEffect(() => {
        if (span.Span !== '' && flamechart && view && flamechartContainer) {
          const flameNode = flamechart.getFrameWithName(span.Span);

          if (flameNode && flamechartContainer) {
            onSelectFrame(flameNode)
            // view.setSelectFrame(flameNode)
            // handleSelectFlamechart(flameNode)
            view.focusToFrame(flameNode)
            // setView()
          }

        }
      }, [span, view, flamechart, flamechartContainer])

      const tooltipContent = useMemo(() => {
        if (disableTooltip || (!hoverFrame?.frame && !hoverTiming?.timing)) {
          return undefined
        }

        if (hoverFrame?.frame) {
          return typeof renderTooltip === 'function' ? (
            renderTooltip(hoverFrame.frame, flamechart, theme)
          ) : hoverFrame.frame.node.frame instanceof TimingFrame ? (
            <TimingTreeNodeTooltip frame={hoverFrame.frame.node.frame} />
          ) : hoverFrame.frame.node.frame instanceof NetworkFrame ? (
            <NetworkTreeNodeTooltip frame={hoverFrame.frame.node.frame} />
          ) : hoverFrame.frame.node.frame instanceof PerfseeFrame ? (
            <PerfseeFlamechartTooltip node={hoverFrame.frame.node} theme={theme} formatValue={flamechart.formatValue} />
          ) : (
            <CallTreeNodeTooltip node={hoverFrame.frame.node} theme={theme} formatValue={flamechart.formatValue} />
          )
        }

        if (hoverTiming?.timing) {
          return typeof renderTooltip === 'function'
            ? renderTimingTooltip?.(hoverTiming.timing, flamechart, theme)
            : renderTimingNameTooltip({ timing: hoverTiming.timing })
        }
      }, [
        disableTooltip,
        flamechart,
        hoverFrame?.frame,
        hoverTiming?.timing,
        renderTimingTooltip,
        renderTooltip,
        theme,
      ])

      const tooltip = useMemo(() => {
        if (disableTooltip) {
          return <></>
        }

        if ((!hoverFrame && !hoverTiming) || tooltipContent === undefined) {
          return <Hovertip theme={theme} />
        }

        const offset = hoverFrame
          ? new Vec2(hoverFrame.event.clientX, hoverFrame.event.clientY)
          : new Vec2(hoverTiming!.event.clientX, hoverTiming!.event.clientY)

        return (
          <Hovertip offset={offset} theme={theme}>
            {tooltipContent}
          </Hovertip>
        )
      }, [disableTooltip, hoverFrame, hoverTiming, theme, tooltipContent])

      const handleSelectFlamechart = useCallback(
        (frame: FlamechartFrame | null) => {
          if (frame) {
            setSelectedNode([frame.node.frame.serviceName.toString()])
            dispatch(setSpanState({ span: frame.node.frame.key.toString(), service: frame.node.frame.serviceName, type: '' }))
            dispatch(setHostnameState(frame.node.frame.host))
          } else { setSelectedNode([]) }
          // console.log(frame);
          onSelectFrame?.(frame)
        },
        [onSelectFrame],
      )

      const handleSelectDetailView = useCallback(
        (frame: FlamechartFrame) => {
          if (!frame) return
          if (!view) return

          view.focusToFrame(frame)
        },
        [view],
      )

      const handleHoverDetailView = useCallback(
        (frame: FlamechartFrame | null) => {
          onExternalHoverFrame(frame)
          view?.setHoverFrame(frame ?? undefined)
        },
        [view],
      )

      useEffect(() => {
        if (!view) return
        view.setSearchResults(selectResult)

        if (!selectResult) return

        const { matchFrames, highestScoreFrame } = flamechart.search(selectResult)

        if (matchFrames.length === 0) return

        const viewportRect = view.computeFocusViewportRect(matchFrames, highestScoreFrame)
        if (viewportRect) {
          view.focusToViewportRect(viewportRect, false)
          view.highlightSearchResult()
          if (matchFrames.length === 1) {
            setSelectedFrame(matchFrames[0])
          } else {
            setSelectedFrame(null)
          }
        }
      }, [view, flamechart, selectResult])

      const onSelectNode = (selectKey: React.Key[]) => {
        setSelectResult(new ProfileServiceSearchEngine(selectKey[0].toString()))
      }

      // const detailViewHoverFrame = hoverFrame?.frame ?? externalHoverFrame
      // const detailView = !disableDetailView && selectedFrame && (
      //   <FlamechartDetailView
      //     flamechart={flamechart}
      //     theme={theme}
      //     selectedFrame={selectedFrame}
      //     onSelectFrame={handleSelectDetailView}
      //     onHoverFrame={handleHoverDetailView}
      //     onOpenFile={onOpenFile}
      //     ext={externalHoverFrame}
      //     hoverFrame={detailViewHoverFrame}
      //   />
      // )

      useEffect(() => {
        if (flamechartContainer) {
          const newView = new FlamechartView(flamechartContainer, theme, bindingManager, {
            initialLeft,
            initialRight,
            minLeft,
            maxRight,
            topPadding,
            disableTimeIndicators,
            bottomTimingLabels,
            bottomPadding,
            hiddenFrameLabels,
            disableTimelineCursor,
            onNodeSelect: handleSelectFlamechart,
            onNodeHover: onFrameHover,
            onTimingHover: onTimingHover,
            onTimingClick: onClickTiming,
          })

          setView(newView)
          return () => {
            newView.dispose()
          }
        }
      }, [
        bindingManager,
        disableTimeIndicators,
        disableTimelineCursor,
        flamechartContainer,
        handleSelectFlamechart,
        initialLeft,
        initialRight,
        bottomTimingLabels,
        bottomPadding,
        maxRight,
        minLeft,
        theme,
        topPadding,
        hiddenFrameLabels,
        onClickTiming,
      ])

      useEffect(() => {
        if (view && flamechart) {
          view.setFlamechart(flamechart)
        }
      }, [view, flamechart])

      useEffect(() => {
        if (view) {
          view.setTimings(timings ?? [])
        }
      }, [view, timings])

      useEffect(() => {
        if (view) {
          view.setImages(images ?? [])
        }
      }, [view, images])

      useEffect(() => {
        if (view) {
          view.setSelectFrame(selectedFrame || undefined)
        }
      }, [view, selectedFrame])

      return (
        <div style={{ position: 'relative', height, overflow: 'hidden', ...style }}>
          {!disableDetailView ? (
            // <SplitView
            //   width={width}
            //   height={height}
            //   minSize={selectedFrame ? SplitViewMinSize : SplitViewMinSizeNoDetailView}
            //   maxSize={selectedFrame ? SplitViewMaxSize : SplitViewMaxSizeNoDetailView}
            //   size={selectedFrame ? splitSize : SplitViewDefaultSize}
            //   grow={SplitViewDefaultGrow}
            //   shrink={SplitViewDefaultShrink}
            //   onSizeChange={selectedFrame ? setSplitSize : void 0}
            //   direction="column"
            // >
            //   <div ref={setFlamechartContainer} style={{ width, height }} />
            //   {detailView ?? <></>}
            // </SplitView>
            <Split
              style={{ width: '100%', height: '100%' }}
              sizes={[40, 60]}
              minSize={100}
              dragInterval={1}
              cursor='row-resize'
              direction='vertical'
              className='split'
              key={themeMode}
              // gutterStyle={gutterStyle}
              gutter={() => {
                const gutterWrapper = document.createElement("div");

                const root = ReactDOM.createRoot(gutterWrapper);
                root.render(<GutterComponent theme={themeMode} />)
                return gutterWrapper;
              }}
            >
              <div className='span-container' style={{ width: '100%', height: '80dvh', display: 'flex', justifyContent: 'space-between' }} >
                <div ref={setFlamechartContainer} style={{ flexBasis: '80%', width, height }} />
                <div style={{ flexBasis: '20%', border: `1px solid ${themeMode === 'dark' ? '#515151' : '#d0cfcf'}` }}>
                  <ConfigProvider
                    theme={{
                      components: {
                        Tree: {
                          nodeSelectedBg: themeMode === 'dark' ? '#525252' : '#c9c9c9',
                        },

                      },
                    }}
                  >
                    {typeProfile && <Tree
                      defaultExpandAll
                      style={{
                        backgroundColor: themeMode === 'dark' ? '#302c34' : '#ffffff',
                        color: themeMode === 'dark' ? '#ffffff' : '#10141c',
                        width: '100%',
                      }}
                      switcherIcon={<DownOutlined />}
                      onSelect={(selectkey) => onSelectNode(selectkey)}
                      // onCheck={onCheck}
                      selectedKeys={selectedNode}
                      defaultSelectedKeys={[]}
                      treeData={typeProfile}
                    />}
                  </ConfigProvider>

                </div>
              </div>
              {/* {detailView ?? <div> Something should be here</div>} */}
              <SpanDetails
                additionalData={{
                  flamechart: flamechart,
                  selectedFrame: selectedFrame,
                  theme: theme,
                  ext: externalHoverFrame,
                  onSelectFrame: handleSelectDetailView,
                  onHoverFrame: handleHoverDetailView,
                  onOpenFile: onOpenFile
                }}
              />
            </Split>
          ) : (
            <div ref={setFlamechartContainer} style={{ width, height }} />
          )}
          {tooltip}
        </div>
      )
    },
  ),
)

FlamechartViewContainer.displayName = 'FlamechartViewContainer'