import React from 'react'

function Display(props){
    return (
        <>
            <div className='card-body text-end fs-2'>
                <input className="form-control" type="text" value={props.value} aria-label="readonly input example" readOnly/>
            </div>
        </>
    )
}

export default Display