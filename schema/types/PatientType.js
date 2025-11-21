const graphql = require("graphql");
const {GraphQLObjectType, GraphQLInt, GraphQLID, GraphQLString} = require("graphql");

const PatientType = new GraphQLObjectType({
    name: "PatientType",
    fields: () => {
        return {
            id: {type: GraphQLID},
            name: {type: GraphQLString},
            age: {type: GraphQLString},
            weight: {type: GraphQLInt},
            gender: {type: GraphQLString},
            address: {type: GraphQLString},
            phone: {type: GraphQLString},
            email: {type: GraphQLString},
        }
    },
});

module.exports = {PatientType};