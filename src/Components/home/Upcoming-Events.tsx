import { CalendarOutlined } from '@ant-design/icons'
import { Card } from 'antd/lib'
import React, { useState } from 'react'
import { Text } from '../text'
import { Badge, List } from 'antd'
import UpcomingEventsSkeleton from '../skeleton/upcoming-events'
import { getDate } from '@/utilities/helpers'
import { useList } from '@refinedev/core'

const UpcomingEvents = () => {
    const [isLoading,setIsLoading] = useState(true)
    const {data, isLoading: eventsLoading} = useList({
        resource: 'events'
    })
  return (
    <div>
      <Card
        style={{height:'100%'}}
        headStyle={{padding:'8px 16px'}}
        bodyStyle={{padding:'0 1rem'}}
        title = {
            <div style={{
                display:'flex',
                alignItems:'center',
                gap:'8px',
            }}>
                <CalendarOutlined />
                <Text size="sm" style={{marginLeft:'0.7rem'}}>
                    Upcoming Events
                </Text>
            </div>
        }
        >
        {isLoading ? (
            <List itemLayout='horizontal'
                dataSource={Array.from({ length:5 }).map((_,index) => ({
                    id:index,
                }))}
                renderItem={() => <UpcomingEventsSkeleton />}
                />
            
        ):(
           <List itemLayout='horizontal'
                dataSource={[]}
                renderItem={(items) =>{
                    const renderDate = getDate(items.startDate,items.endDate)
                    return(
                        <List.Item>
                            <List.Item.Meta 
                            avatar={<Badge color={items.color}}
                            title={<Text size="xs">{renderDate}</Text>}
                            description={<Text ellipsis={{tooltip: true}} strong>
                                {items.title}
                            </Text>}
                            />
                        </List.Item>
                    )
                }}
                />
        )}
      </Card>
    </div>
  )
}

export default UpcomingEvents
