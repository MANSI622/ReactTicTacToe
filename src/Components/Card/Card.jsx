import React from 'react'
import './Card.css'
import Icon from '../Icon/Icon'

function Card({player, play,index}) {

  let icon =<Icon/>
  if(player =='X'){
    icon = <Icon name ='cross'/>
  }else if(player == 'O'){
    icon =<Icon name ='circle'/>
  }

   
  return (
    <div className='card' 
     onClick ={play}>
        {
            icon
        }
    </div>
  )
}

export default Card