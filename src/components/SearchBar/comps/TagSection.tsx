import TimeTag from './TimeTag'

type Props = {
    titleSection: string
    listTitle: string[]
}

const TagSection = ({ listTitle, titleSection }: Props) => {
    return (
        <>
            <div> {titleSection}</div>
            <div style={{ lineHeight: 2 }}>
                {listTitle.map((item) => {
                    return <TimeTag key={item} title={item} />
                })}
            </div>
        </>
    )
}

export default TagSection