const graphql = require("graphql");
const {GraphQLObjectType, GraphQLID, GraphQLString, GraphQLInt} = require("graphql");

const DoctorType = new GraphQLObjectType({
    name: "DoctorType",
    fields: () => {
        return {
            id: {type: GraphQLID},
            name: {type: GraphQLString},
            age: {type: GraphQLInt},
            degree: {type: GraphQLString},
            bmdc_reg: {type: GraphQLString},
            phone: {type: GraphQLString},
            email: {type: GraphQLString},
        };
    },
});

module.exports = {DoctorType};