import mongoose  from "mongoose";

const dbConnection = async () => {
    try{
        await mongoose.connect(process.env.DBURI, {
            // ssl: true,
            // tlsAllowInvalidCertificates: false
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log(`* Database Connection Established`);
    }catch(err){
        console.error(err);
        process.exit(1);
    }
}

export default dbConnection;