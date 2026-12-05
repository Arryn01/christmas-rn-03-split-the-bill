import { Alert, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app_text';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text_field';
import { useTheme } from '@/theme';
import { SetStateAction, useState } from 'react';
import { Divider } from '@/components/divider';
import Slider from '@react-native-community/slider';
import { Card } from '@/components/card';
import { IconButton } from '@/components/icon_button';

type Person = {
  name: string;
}

export default function Index() {

  const { colors } = useTheme();

  const [amount, setAmount] = useState(0.00);
  const [maxAmount, setMaxAmount] = useState(50);

  const [people, setPeople] = useState<Person[]>([])

  const [personToAdd, setPersonToAdd] = useState("")

  const [showAddPerson, setShowAddPerson] = useState(false)

  const handleAmountChange = (value: SetStateAction<number>) => {
    setAmount(value)
  }

  const handleAddPerson = () => {
    if (personToAdd.trim() === "") {
      return;
    }
    setPeople([...people, { name: personToAdd }]);
    setPersonToAdd("");
  }

  const handleRemovePerson = (index: number) => {
    Alert.alert("Remove Person", `Are you sure you want to remove ${people[index].name}?`, [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Remove",
        onPress: () => {
          setPeople(people.filter((_, i) => i !== index));
        },
      },
    ]);
  }

  return (
    <Screen>

      <View style={{ alignItems: "center", justifyContent: "center" }}>
        <AppText variant="title" color="text">Split the Bill</AppText>
      </View>

      <Divider />

      <AppText variant="heading" color="text">Total Amount:</AppText>

      <AppText variant="super" color="text">£{amount.toFixed(2)}</AppText>

      <Slider
        minimumValue={0}
        maximumValue={maxAmount}
        value={amount}
        step={0.5}
        onValueChange={handleAmountChange}
      />

      <Divider />

      <View style={styles.row}>
        <AppText variant="heading" color="text">People</AppText>
        <IconButton title={showAddPerson ? "-" : "+"} onPress={() => setShowAddPerson((prev) => !prev)} />
      </View>

      {people.length > 0 && people.map((person, index) => 

        <Card key={index} onPress={() => handleRemovePerson(index)}>
          <View style={styles.row}>
          <AppText variant="heading">{person.name}</AppText>
          <AppText variant="heading">£{(amount / people.length).toFixed(2)}</AppText>
          </View>
        </Card>

      )}

      {people.length > 0 && (
        <>
          <AppText variant="caption">Click on a person to remove them</AppText>
        </>
      )}

      <Divider />

      {showAddPerson && (
        <>
          <TextField label={"Add Person"} placeholder='Name' value={personToAdd} onChangeText={setPersonToAdd} />
          <Button title={"Add"} onPress={handleAddPerson} />
        </>
      )}

    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  }
});
