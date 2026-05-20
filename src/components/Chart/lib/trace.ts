import { lastOf, KeyedSet } from './utils'
import { ValueFormatter, RawValueFormatter } from './value-formatters'
import { FileFormat } from './file-format-spec'

export interface FrameInfo {
    key: string | number

    // Name of the frame. May be a method name, e.g.
    // "ActiveRecord##to_hash"
    name: string

    // File path of the code corresponding to this
    // call stack frame.
    file?: string

    // Line in the given file where this frame occurs, 1-based.
    line?: number

    // Column in the file, 1-based.
    col?: number

    extra?: any
}

export type SymbolRemapper = (frame: Frame) => { name?: string; file?: string; line?: number; col?: number } | null

export class HasWeights {
    private selfWeight = 0
    private totalWeight = 0
    getSelfWeight() {
        return this.selfWeight
    }
    getTotalWeight() {
        return this.totalWeight
    }
    addToTotalWeight(delta: number) {
        this.totalWeight += delta
    }
    addToSelfWeight(delta: number) {
        this.selfWeight += delta
    }

    overwriteWeightWith(other: HasWeights) {
        this.selfWeight = other.selfWeight
        this.totalWeight = other.totalWeight
    }
}

export class Frame extends HasWeights implements FrameInfo {
    key: string | number

    // Name of the frame. May be a method name, e.g.
    // "ActiveRecord##to_hash"
    name: string

    // File path of the code corresponding to this
    // call stack frame.
    file?: string

    // Line in the given file where this frame occurs
    line?: number

    // Column in the file
    col?: number

    extra?: any

    public constructor(info: FrameInfo) {
        super()
        this.key = info.key
        this.name = info.name
        this.file = info.file
        this.line = info.line
        this.col = info.col
        this.extra = info.extra
    }

    static root = new Frame({
        key: '(trace root)',
        name: '(trace root)',
    })

    static getOrInsert(set: KeyedSet<Frame>, info: Frame) {
        return set.getOrInsert(info)
    }
}

export enum CallTreeNodeAttribute {
    NORMAL = 0,
    LONG_TASK = 1,
}

export class CallTreeNode extends HasWeights {
    children: CallTreeNode[] = []
    attributes: CallTreeNodeAttribute = 0

    isRoot() {
        return this.frame.key === Frame.root.key
    }

    // If a node is "frozen", it means it should no longer be mutated.
    private frozen = false
    isFrozen() {
        return this.frozen
    }
    freeze() {
        this.frozen = true
    }

    constructor(readonly frame: Frame, readonly parent: CallTreeNode | null) {
        super()
    }
}

export class Tracing { 
    protected name: string = ''

    protected id: string = 'trace-id-'
   
    

    protected totalWeight: number

    protected maxValue: number
    
    protected minValue: number

    protected frame = new KeyedSet<Frame>()

    protected appendOrderCalltreeRoot = new CallTreeNode(Frame.root, null)

    public getAppendOrderCalltreeRoot() {
      return this.appendOrderCalltreeRoot
    }
}

