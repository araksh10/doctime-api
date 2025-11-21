const graphql = require("graphql");
const Doctor = require("../models/Doctor");
const {DoctorType} = require("./types/DoctorType");
const Patient = require("../models/Patient");
const {PatientType} = require("./types/PatientType");
const {GraphQLObjectType, GraphQLNonNull, GraphQLString, GraphQLID, GraphQLInt} = require("graphql");
const {Query} = require("mongoose");

const Mutation = new GraphQLObjectType({
    name: "Mutation",
    fields: {
        //Adding
        addDoctor: {
            type: DoctorType,
            args: {
                name: {type: new GraphQLNonNull(GraphQLString)},
                age: {type: GraphQLInt},
                degree: {type: GraphQLString},
                bmdc_reg: {type: GraphQLString},
                phone: {type: GraphQLString},
                email: {type: GraphQLString},
            },
            resolve(parent, args) {
                const doctor = new Doctor({
                    ...args,
                });
                return doctor.save();
            },
        },
        addPatient: {
            type: PatientType,
            args: {
                name: {type: new GraphQLNonNull(GraphQLString)},
                age: {type: GraphQLString},
                weight: {type: GraphQLInt},
                gender: {type: GraphQLString},
                address: {type: GraphQLString},
                phone: {type: GraphQLString},
                email: {type: GraphQLString},
            },
            resolve(parent, args) {
                const patient = new Patient({
                    ...args,
                });
                return patient.save();
            },
        },

        //Updating
        updateDoctor: {
            type: DoctorType,
            args: {
                id: {type: new GraphQLNonNull(GraphQLID)},
                name: {type : new GraphQLNonNull(GraphQLString)},
                age: {type : GraphQLString},
                degree: {type : GraphQLString},
                bmdc_reg: {type : new GraphQLNonNull(GraphQLString)},
                phone: {type : GraphQLString},
                email: {type : GraphQLString},
            },
            async resolve(parent, args) {
                const updateDoctor = {...args};
                Object.keys(updateDoctor).forEach((key) => {
                    if (updateDoctor[key] == null) delete updateDoctor[key];
                });
                return Doctor.findByIdAndUpdate(args.id, updateDoctor, {new: true});
            },
        },

        updatePatient: {
            type: PatientType,
            args: {
                id: {type: new GraphQLNonNull(GraphQLID)},
                name: {type : new GraphQLNonNull(GraphQLString)},
                age: {type : GraphQLString},
                weight: {type : GraphQLInt},
                gender: {type : GraphQLString},
                address: {type : GraphQLString},
                phone: {type : GraphQLString},
                email: {type : GraphQLString},
            },
            async resolve(parent, args) {
                const updatePatient = {...args};
                Object.keys(updatePatient).forEach((key) => {
                    if (updatePatient[key] == null) delete updatePatient[key];
                });
                return Doctor.findByIdAndUpdate(args.id, updatePatient, {new: true});
            },
        },

        //Deleting
        deleteDoctor: {
            type: DoctorType,
            args: {id: {type: new GraphQLNonNull(GraphQLID)}},
            resolve(parent, args) {
                return Doctor.findByIdAndDelete(args.id);
            },
        },

        deletePatient: {
            type: PatientType,
            args: {id: {type: new GraphQLNonNull(GraphQLID)}},
            resolve(parent, args) {
                return Patient.findByIdAndDelete(args.id);
            },
        },
    },
});

module.exports = Mutation;