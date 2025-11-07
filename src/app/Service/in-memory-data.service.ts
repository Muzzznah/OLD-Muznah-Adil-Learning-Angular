import { InMemoryDbService } from 'angular-in-memory-web-api';
import {Cat} from '../Shared/Models/cat';
export class InMemoryDataService implements InMemoryDbService {
  createDb() {

    const cats: Cat[] = [
      {id: 1, firstName: "Matt", lastName: "Haug", breed: "Siamese", isFurry: false},
      {id: 2, firstName: "Darren", lastName: "Takakki", breed: "Maine Coon", isFurry: true},
      {id: 3, firstName: "Sophie", lastName: "Whiskerly", breed: "Persian", isFurry: true},
      {id: 4, firstName: "Leo", lastName: "Clawson", breed: "Bengal", isFurry: false},
      {id: 5, firstName: "Chloe", lastName: "Meowkins", breed: "Sphynx", isFurry: false},
      {id: 6, firstName: "Oliver", lastName: "Purrman", breed: "British Shorthair", isFurry: true},
      {id: 7, firstName: "Nina", lastName: "Tabbers", breed: "Ragdoll", isFurry: true},
      {id: 8, firstName: "Felix", lastName: "McScratch", breed: "Russian Blue", isFurry: true}
    ];

    return { cats };
  }


}
