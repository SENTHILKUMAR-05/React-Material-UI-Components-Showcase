import { DeleteForever } from '@mui/icons-material';
import { Button, IconButton, Stack } from '@mui/material'
import React from 'react'

function Demo() {
  return (
    <div >
        <h1>Material UI components</h1>

        {/* Sample button varients. */}
      <Button variant='text'>Submit</Button>
      <Button variant='contained'>Submit</Button>
      <Button variant='outlined'>Submit</Button>

     {/* Disabled button */}
      <Button variant='disabled'>Submit</Button>

    {/* Link button */}
    <Button variant='contained' href='#conatct.html'>CONTACT</Button>

    {/* Alert Button */}
    <Button variant='outlined' onClick={ () => {alert ('Welcome to MUI'); } }>CONTACT</Button>
    <br/> <hr />

    {/* Button colors */}

    <Button variant='contained' color='primary'>Submit</Button>
    <Button variant='contained' color='secondary'>Submit</Button>
    <Button variant='contained' color='error'>Submit</Button>
    <Button variant='contained' color='info'>Submit</Button>
    <Button variant='contained' color='success'>Submit</Button> 
    <Button variant='contained' color='warning'>Submit</Button>


    <br/> <hr />
    {/* Button sizes */}
    <Button variant='contained' color='warning'size='small' >Submit</Button>
    <Button variant='contained' color='warning'size='medium' >Submit</Button>
    <Button variant='contained' color='warning'size='large' >Submit</Button> <br/> 
    <hr/>
    {/* Button sizes with stack (column) */}
    <Stack direction= "column">
    <Button variant='contained' color='warning'size='small' >Submit</Button>
    <Button variant='contained' color='warning'size='medium' >Submit</Button>
    <Button variant='contained' color='warning'size='large' >Submit</Button>

    </Stack> <br/> <hr/>
    {/* Button sizes with stack (row) */}

    <Stack direction= "row">
    <Button variant='contained' color='warning'size='small' >Submit</Button>
    <Button variant='contained' color='warning'size='medium' >Submit</Button>
    <Button variant='contained' color='warning'size='large' >Submit</Button>

    <IconButton>
       
    </IconButton>
    </Stack>


    </div>
  )
}

export default Demo
