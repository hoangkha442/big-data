import { buildFlamechart, Flamechart, RootFilter, Frame, Profile, TimingFrame } from '@perfsee/flamechart'
import { NodeProcessor } from '@perfsee/flamechart/esm/lib/flamechart'

import { ReactFrame, ReactProfile } from './lib/react-devtool/react-profile'
// import { TracehouseGroupedFrame } from '../lib/tracehouse-profile'
import { memoizeByReference } from './lib/utils'
import { NonStackTreeNode } from '@perfsee/flamechart/esm/lib/non-stack-profile'
import { TracehouseGroupedFrame } from '@perfsee/flamechart/esm/lib/tracehouse-profile'

export const createGetColorBucketForFrame = memoizeByReference((frameToColorBucket: Map<number | string, number>) => {
    return (frame: Frame): number => {
        return frameToColorBucket.get(frame.key) ?? 0
    }
})

export const getFrameToColorBucket = memoizeByReference((profile: Profile): Map<string | number, number> => {
    const frames: Frame[] = []
    profile.forEachFrame((f) => frames.push(f))
    function key(f: Frame) {
        return (f.file ?? '') + f.name
    }
    function compare(a: Frame, b: Frame) {
        return key(a) > key(b) ? 1 : -1
    }
    frames.sort(compare)
    const frameToColorBucket = new Map<string | number, number>()
    for (let i = 0; i < frames.length; i++) {
        frameToColorBucket.set(frames[i].key, Math.floor((255 * i) / frames.length))
    }

    return frameToColorBucket
})
