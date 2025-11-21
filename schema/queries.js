const graphQL = require('graphql');
const Doctor = require('../models/Doctor');
const {DoctorType} = require('./types/DoctorType');
const Patient = require('../models/Patient');
const {PatientType} = require('./types/PatientType');
const {GraphQLObjectType, GraphQLList, GraphQLString, GraphQLInt, GraphQLID} = require("graphql");

const RootQuery = new GraphQLObjectType({
    name: 'RootQueryType',
    fields: {
        doctors: {
            type: new GraphQLList(DoctorType),
            resolve(parent, args) {
                return Doctor.find();
            },
        },
        patients: {
            type: new GraphQLList(PatientType),
            resolve(parent, args) {
                return Patient.find();
            },
        },
        doctor: {
            type: DoctorType,
            args: {id: {type: GraphQLID}},
            resolve(parent, args) {
                return Doctor.findById(args.id);
            }
        },
        patient: {
            type: PatientType,
            args: {id: {type: GraphQLID}},
            resolve(parent, args) {
                return Patient.findById(args.id);
            }
        },
        doctorByName: {
            type: new GraphQLList(DoctorType),
            args: {name: {type: GraphQLString}},
            resolve(parent, args) {
                return Doctor.find({name: {$regex: args.name, $options: 'i'}});
            },
        }


    }
});

module.exports = RootQuery;