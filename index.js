import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/mydatabase")
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.error("Failed to connect to MongoDB", err))

const personSchema = new mongoose.Schema({
  name: String,
  age: Number
})

const Person = mongoose.model("Person", personSchema)

app.get("/persons", async (req, res) => {
  try{
    const persons = await Person.find();
    res.json(persons);
  } catch(error){
    res.status(500).json({error: "Failed to fetch persons"})
  }
});

app.post("/persons", async (req, res) => {
  try{ 
    const newPerson = new Person (req.body);
    await newPerson.save();
    res.json(newPerson);
  } catch (error){
    res.status(500).json({error: "Failed to post persons"})
  }
});

app.put("/persons/:id", async (req, res) => {
  try{
      const {id} = req.params;
  const updatedData = req.body;
  const updatedPerson = await Person.findByIdAndUpdate(id, updatedData, {
    new: true
  });
  if(!updatedPerson){
    return res.status(404).json({error: "Person not found"});
  }   
  res.json(updatedPerson);
  } catch(error){
     res.status(500).json({error: "Failed to update persons"})
  }
});

app.delete("/persons/:id", async(req, res) =>{
  try{
  const {id} = req.params;
  const deletedPerson = await Person.findByIdAndDelete(id);
  if(!deletedPerson){
    return res.status(404).json({error: "Person not found"});
  }
  res.json({message: "Person deleted successfully"});
} catch(error){
   res.status(500).json({error: "Failed to delete persons"})
}
})

app.listen(3000, () => {
  console.log(`Server is running on port 3000`)
})
