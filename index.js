const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const app = express();


app.use(cors());
app.use(express.json());
app.use(express.static('dist'));
morgan.token('body', (request, response) => {
    return JSON.stringify(request.body);
});

app.use(morgan(':method :url :status :res[content-length] - :response-time ms body::body'));

let persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]


app.get('/api/persons', (request,response) => {
    return response.json(persons);
});

app.get('/api/info', (request, response) => {
    const fullDate = new Date();
    return response.send(`PhoneBook has info for ${persons.length} people </br> ${fullDate}`);
});

app.get('/api/persons/:id', (request, response) => {
    const id = request.params.id;
    const person = persons.find(person => person.id === id);

    if(person){
        return response.json(person);
    }else{
        response.status(404).send('Data not found');
    }
})

app.delete('/api/persons/:id', (request, response)=>{
    const id  =  request.params.id;
    const person = persons.filter(person => person.id === id);

    if(person){
        response.json(person);
       // response.status(204).send();
    }else{
        response.status(404).send('Element not found');
    }
})

app.post('/api/persons', (request, response) => {
    const newId  = Math.random() * 10000;
    const body = request.body;

    if(!body.name || !body.number){
       return response.status(404).json({error: 'Missing value'});
    }

    const alreadyExist = persons.find(person => person.name === body.name);
    if(alreadyExist){
        console.log(alreadyExist);
        return response.status(404).json({error: 'Name must be unique'});
    }
    const person  = {
        name: body.name,
        number: body.number,
        id: newId
    }

    persons = persons.concat(person);
    response.json(person);

})


const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`The application is running at the port ${PORT}`);
})