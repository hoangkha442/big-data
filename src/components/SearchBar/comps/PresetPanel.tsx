import { Card } from 'antd'
import TagSection from './TagSection'
import { FIXED_SECTION, RELATIVE_SECTION, UNIX_TIMESTAMP_SECTION } from '../../../constants/TagContanst'
import { PositionContainer } from '@pigdata/components/SearchBar/SearchBar'

type Props = {
    panelPosition: PositionContainer | null
}

const PresetPanel = ({ panelPosition }: Props) => {
    return (
        <div style={{
            position: 'absolute',
            bottom: panelPosition?.y,
            right: panelPosition?.x,
            // boxShadow: '2px 0px 11px 0px rgba(0,0,0,0.75)',
        }}>

            <Card size="small" style={{ boxShadow: '0px 0px 11px 0px rgba(140,140,140,0.75)', width: 400, height: 320 }} title="Preset Option">
                <TagSection titleSection="Relative" listTitle={RELATIVE_SECTION} />
                <TagSection titleSection="Fixed" listTitle={FIXED_SECTION} />
                <TagSection titleSection="Unix timestamps" listTitle={UNIX_TIMESTAMP_SECTION} />
            </Card>
        </div>
    )
}

export default PresetPanel