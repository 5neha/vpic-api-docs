# Data Dictionary — Full Generated Reference

Generated 2026-12-27T17:47:31+00:00 from GetVehicleVariableList, DecodeVin, and DecodeVinValues.
Catalog variables: 145. Flat-decode fields: 154.
Lookup value lists are stored in data/values/{id}.json.

| ID | Variable | Group | Type | Flat key | Values | Source |
|---|---|---|---|---|---|---|
| 1 | Other Battery Info | Mechanical/Battery | string |  |  | catalog |
| 2 | Battery Type | Mechanical/Battery | lookup | BatteryType | 9 | catalog |
| 3 | Bed Type | Exterior/Truck | lookup | BedType | 4 | catalog |
| 4 | Cab Type | Exterior/Truck | lookup |  | 12 | catalog |
| 5 | Body Class | Exterior/Body | lookup | BodyClass | 71 | catalog |
| 9 | Engine Number of Cylinders | Engine | int |  |  | catalog |
| 10 | Destination Market | General | lookup | DestinationMarket | 35 | catalog |
| 11 | Displacement (CC) | Engine | decimal | DisplacementCC |  | catalog |
| 12 | Displacement (CI) | Engine | decimal | DisplacementCI |  | catalog |
| 13 | Displacement (L) | Engine | decimal | DisplacementL |  | catalog |
| 14 | Doors | Exterior/Body | int | Doors |  | catalog |
| 15 | Drive Type | Mechanical/Drivetrain | lookup | DriveType | 23 | catalog |
| 17 | Engine Stroke Cycles | Engine | int |  |  | catalog |
| 18 | Engine Model | Engine | string | EngineModel |  | catalog |
| 21 | Engine Power (kW) | Engine | decimal |  |  | catalog |
| 23 | Entertainment System | Interior | lookup | EntertainmentSystem | 2 | catalog |
| 24 | Fuel Type - Primary | Engine | lookup | FuelTypePrimary | 14 | catalog |
| 25 | Gross Vehicle Weight Rating From | Exterior/Dimension | lookup |  | 16 | catalog |
| 26 | Make | General | lookup | Make | 12490 | catalog |
| 27 | Manufacturer Name | General | lookup |  | 23331 | catalog |
| 28 | Model | General | lookup | Model | 32684 | catalog |
| 29 | Model Year | General | int | ModelYear |  | catalog |
| 31 | Plant City | General | string | PlantCity |  | catalog |
| 33 | Number of Seats | Interior/Seat | int |  |  | catalog |
| 34 | Series | General | string | Series |  | catalog |
| 36 | Steering Location | Interior | lookup | SteeringLocation | 2 | catalog |
| 37 | Transmission Style | Mechanical/Transmission | lookup | TransmissionStyle | 12 | catalog |
| 38 | Trim | General | string | Trim |  | catalog |
| 39 | Vehicle Type | General | lookup | VehicleType | 9 | catalog |
| 40 | Windows | Exterior/Body | int | Windows |  | catalog |
| 41 | Axles | Mechanical/Drivetrain | int | Axles |  | catalog |
| 42 | Brake System Type | Mechanical/Brake | lookup | BrakeSystemType | 5 | catalog |
| 48 | Number of Battery Cells per Module | Mechanical/Battery | int |  |  | catalog |
| 49 | Bed Length (inches) | Exterior/Dimension | int |  |  | catalog |
| 52 | Brake System Description | Mechanical/Brake | string |  |  | catalog |
| 54 | Curb Weight (pounds) | Exterior/Dimension | int |  |  | catalog |
| 55 | Curtain Air Bag Locations | Passive Safety System/Air Bag Location | lookup |  | 6 | catalog |
| 56 | Seat Cushion Air Bag Locations | Passive Safety System/Air Bag Location | lookup |  | 6 | catalog |
| 57 | Battery Current (Amps) From | Mechanical/Battery | int |  |  | catalog |
| 58 | Battery Voltage (Volts) From | Mechanical/Battery | int |  |  | catalog |
| 59 | Battery Energy (kWh) From | Mechanical/Battery | decimal |  |  | catalog |
| 60 | Wheelbase Type | Exterior/Body | lookup | WheelBaseType | 6 | catalog |
| 61 | Number of Seat Rows | Interior/Seat | int |  |  | catalog |
| 62 | Valve Train Design | Engine | lookup | ValveTrainDesign | 4 | catalog |
| 63 | Transmission Speeds | Mechanical/Transmission | int | TransmissionSpeeds |  | catalog |
| 64 | Engine Configuration | Engine | lookup | EngineConfiguration | 5 | catalog |
| 65 | Front Air Bag Locations | Passive Safety System/Air Bag Location | lookup |  | 2 | catalog |
| 66 | Fuel Type - Secondary | Engine | lookup | FuelTypeSecondary | 14 | catalog |
| 67 | Fuel Delivery/Fuel Injection Type | Engine | lookup |  | 9 | catalog |
| 69 | Knee Air Bag Locations | Passive Safety System/Air Bag Location | lookup |  | 3 | catalog |
| 71 | Engine Brake (hp) From | Engine | decimal |  |  | catalog |
| 72 | EV Drive Unit | Mechanical/Battery | lookup | EVDriveUnit | 4 | catalog |
| 75 | Plant Country | General | lookup | PlantCountry | 199 | catalog |
| 76 | Plant Company Name | General | string | PlantCompanyName |  | catalog |
| 77 | Plant State | General | string | PlantState |  | catalog |
| 78 | Pretensioner | Passive Safety System | lookup | Pretensioner | 2 | catalog |
| 79 | Seat Belt Type | Passive Safety System | lookup |  | 3 | catalog |
| 81 | Adaptive Cruise Control (ACC) | Active Safety System/Maintaining Safe Distance | lookup |  | 3 | catalog |
| 86 | Antilock Braking System (ABS) | Active Safety System | lookup |  | 3 | catalog |
| 87 | Crash Imminent Braking (CIB) | Active Safety System/Forward Collision Prevention | lookup |  | 3 | catalog |
| 88 | Blind Spot Warning (BSW) | Active Safety System/Lane and Side Assist | lookup |  | 3 | catalog |
| 96 | NCSA Body Type | Internal | lookup | NCSABodyType | 71 | catalog |
| 97 | NCSA Make | Internal | lookup | NCSAMake | 85 | catalog |
| 98 | NCSA Model | Internal | lookup | NCSAModel | 1752 | catalog |
| 99 | Electronic Stability Control (ESC) | Active Safety System | lookup |  | 3 | catalog |
| 100 | Traction Control | Active Safety System | lookup | TractionControl | 3 | catalog |
| 101 | Forward Collision Warning (FCW) | Active Safety System/Forward Collision Prevention | lookup |  | 3 | catalog |
| 102 | Lane Departure Warning (LDW) | Active Safety System/Lane and Side Assist | lookup |  | 3 | catalog |
| 103 | Lane Keeping Assistance (LKA) | Active Safety System/Lane and Side Assist | lookup |  | 3 | catalog |
| 104 | Backup Camera | Active Safety System/Backing Up and Parking | lookup |  | 3 | catalog |
| 105 | Parking Assist | Active Safety System/Backing Up and Parking | lookup |  | 3 | catalog |
| 107 | Side Air Bag Locations | Passive Safety System/Air Bag Location | lookup |  | 6 | catalog |
| 109 | Trim2 | General | string | Trim2 |  | catalog |
| 110 | Series2 | General | string | Series2 |  | catalog |
| 111 | Wheelbase (inches) From | Exterior/Dimension | decimal |  |  | catalog |
| 112 | Wheelbase (inches) To | Exterior/Dimension | decimal |  |  | catalog |
| 114 | Note | General | string | Note |  | catalog |
| 115 | Number of Wheels | Exterior/Wheel Tire | int |  |  | catalog |
| 116 | Trailer Type Connection | Exterior/Trailer | lookup |  | 9 | catalog |
| 117 | Trailer Body Type | Exterior/Trailer | lookup | TrailerBodyType | 29 | catalog |
| 118 | Trailer Length (feet) | Exterior/Trailer | decimal |  |  | catalog |
| 119 | Wheel Size Front (inches) | Exterior/Wheel Tire | int |  |  | catalog |
| 120 | Wheel Size Rear (inches) | Exterior/Wheel Tire | int |  |  | catalog |
| 121 | Other Restraint System Info | Passive Safety System | string | OtherRestraintSystemInfo |  | catalog |
| 122 | Cooling Type | Engine | lookup | CoolingType | 2 | catalog |
| 125 | Engine Brake (hp) To | Engine | decimal |  |  | catalog |
| 126 | Electrification Level | Engine | lookup | ElectrificationLevel | 6 | catalog |
| 127 | Charger Level | Mechanical/Battery/Charger | lookup | ChargerLevel | 3 | catalog |
| 128 | Charger Power (kW) | Mechanical/Battery/Charger | int | ChargerPowerKW |  | catalog |
| 129 | Other Engine Info | Engine | string | OtherEngineInfo |  | catalog |
| 132 | Battery Current (Amps) To | Mechanical/Battery | int |  |  | catalog |
| 133 | Battery Voltage (Volts) To | Mechanical/Battery | int |  |  | catalog |
| 134 | Battery Energy (kWh) To | Mechanical/Battery | decimal |  |  | catalog |
| 135 | Turbo | Engine | lookup | Turbo | 2 | catalog |
| 136 | Base Price ($) | General | decimal | BasePrice |  | catalog |
| 137 | Number of Battery Modules per Pack | Mechanical/Battery | int |  |  | catalog |
| 138 | Number of Battery Packs per Vehicle | Mechanical/Battery | int |  |  | catalog |
| 139 | Top Speed (mph) | Engine | int | TopSpeedMPH |  | catalog |
| 142 | Suggested VIN |  | string | SuggestedVIN |  | catalog |
| 143 | Error Code |  | lookup | ErrorCode | 15 | catalog |
| 144 | Possible Values |  | string | PossibleValues |  | catalog |
| 145 | Axle Configuration | Mechanical/Drivetrain | lookup | AxleConfiguration | 5 | catalog |
| 146 | Engine Manufacturer | Engine | string | EngineManufacturer |  | catalog |
| 147 | Bus Length (feet) | Exterior/Bus | int |  |  | catalog |
| 148 | Bus Floor Configuration Type | Exterior/Bus | lookup |  | 4 | catalog |
| 149 | Bus Type | Exterior/Bus | lookup | BusType | 7 | catalog |
| 150 | Other Bus Info | Exterior/Bus | string | OtherBusInfo |  | catalog |
| 151 | Custom Motorcycle Type | Exterior/Motorcycle | lookup | CustomMotorcycleType | 21 | catalog |
| 152 | Motorcycle Suspension Type | Exterior/Motorcycle | lookup | MotorcycleSuspensionType | 4 | catalog |
| 153 | Motorcycle Chassis Type | Exterior/Motorcycle | lookup | MotorcycleChassisType | 4 | catalog |
| 154 | Other Motorcycle Info | Exterior/Motorcycle | string | OtherMotorcycleInfo |  | catalog |
| 155 | Other Trailer Info | Exterior/Trailer | string | OtherTrailerInfo |  | catalog |
| 156 | Additional Error Text |  | string | AdditionalErrorText |  | catalog |
| 159 | Track Width (inches) | Exterior/Body | decimal |  |  | catalog |
| 168 | Tire Pressure Monitoring System (TPMS) Type | Active Safety System | lookup |  | 2 | catalog |
| 169 | Active Safety System Note | Active Safety System | string |  |  | catalog |
| 170 | Dynamic Brake Support (DBS) | Active Safety System/Forward Collision Prevention | lookup |  | 3 | catalog |
| 171 | Pedestrian Automatic Emergency Braking (PAEB) | Active Safety System/Forward Collision Prevention | lookup |  | 3 | catalog |
| 172 | Auto-Reverse System for Windows and Sunroofs | Active Safety System | lookup |  | 3 | catalog |
| 173 | Automatic Pedestrian Alerting Sound (for Hybrid and EV only) | Active Safety System | lookup |  | 3 | catalog |
| 174 | Automatic Crash Notification (ACN)/Advanced Automatic Crash Notification (AACN) | Active Safety System/911 Notification | lookup |  | 3 | catalog |
| 175 | Event Data Recorder (EDR) | Active Safety System | lookup |  | 3 | catalog |
| 176 | Keyless Ignition | Active Safety System | lookup | KeylessIgnition | 3 | catalog |
| 177 | Daytime Running Light (DRL) | Active Safety System/Lighting Technologies | lookup |  | 3 | catalog |
| 178 | Headlamp Light Source | Active Safety System/Lighting Technologies | lookup |  | 16 | catalog |
| 179 | Semiautomatic Headlamp Beam Switching | Active Safety System/Lighting Technologies | lookup | SemiautomaticHeadlampBeamSwitching | 3 | catalog |
| 180 | Adaptive Driving Beam (ADB) | Active Safety System/Lighting Technologies | lookup |  | 3 | catalog |
| 181 | SAE Automation Level From | Active Safety System | int |  |  | catalog |
| 182 | SAE Automation Level To | Active Safety System | int | SAEAutomationLevel_to |  | catalog |
| 183 | Rear Cross Traffic Alert | Active Safety System/Backing Up and Parking | lookup | RearCrossTrafficAlert | 3 | catalog |
| 184 | Gross Combination Weight Rating From | Exterior/Dimension | lookup |  | 16 | catalog |
| 185 | Gross Combination Weight Rating To | Exterior/Dimension | lookup |  | 16 | catalog |
| 186 | NCSA Note | Internal | string | NCSANote |  | catalog |
| 190 | Gross Vehicle Weight Rating To | Exterior/Dimension | lookup |  | 16 | catalog |
| 191 | Error Text |  | string | ErrorText |  | catalog |
| 192 | Rear Automatic Emergency Braking | Active Safety System/Backing Up and Parking | lookup | RearAutomaticEmergencyBraking | 3 | catalog |
| 193 | Blind Spot Intervention (BSI) | Active Safety System/Lane and Side Assist | lookup |  | 3 | catalog |
| 194 | Lane Centering Assistance | Active Safety System/Lane and Side Assist | lookup | LaneCenteringAssistance | 3 | catalog |
| 195 | Non-Land Use | General | lookup | NonLandUse | 3 | catalog |
| 196 | Vehicle Descriptor |  | string | VehicleDescriptor |  | catalog |
| 200 | Fuel-Tank Type | Exterior/Motorcycle | lookup | FuelTankType | 4 | catalog |
| 201 | Fuel-Tank Material | Exterior/Motorcycle | lookup | FuelTankMaterial | 6 | catalog |
| 202 | Combined Braking System (CBS) | Exterior/Motorcycle | lookup |  | 3 | catalog |
| 203 | Wheelie Mitigation | Exterior/Motorcycle | lookup | WheelieMitigation | 3 | catalog |
| 204 | Plant Address | General | string |  |  | catalog |
|  | ABS |  |  | ABS |  | observed |
|  | ActiveSafetySysNote |  |  | ActiveSafetySysNote |  | observed |
|  | AdaptiveCruiseControl |  |  | AdaptiveCruiseControl |  | observed |
|  | AdaptiveDrivingBeam |  |  | AdaptiveDrivingBeam |  | observed |
|  | AdaptiveHeadlights |  |  | AdaptiveHeadlights |  | observed |
|  | AirBagLocCurtain |  |  | AirBagLocCurtain |  | observed |
|  | AirBagLocFront |  |  | AirBagLocFront |  | observed |
|  | AirBagLocKnee |  |  | AirBagLocKnee |  | observed |
|  | AirBagLocSeatCushion |  |  | AirBagLocSeatCushion |  | observed |
|  | AirBagLocSide |  |  | AirBagLocSide |  | observed |
|  | AutoReverseSystem |  |  | AutoReverseSystem |  | observed |
|  | AutomaticPedestrianAlertingSound |  |  | AutomaticPedestrianAlertingSound |  | observed |
|  | BatteryA |  |  | BatteryA |  | observed |
|  | BatteryA_to |  |  | BatteryA_to |  | observed |
|  | BatteryCells |  |  | BatteryCells |  | observed |
|  | BatteryInfo |  |  | BatteryInfo |  | observed |
|  | BatteryKWh |  |  | BatteryKWh |  | observed |
|  | BatteryKWh_to |  |  | BatteryKWh_to |  | observed |
|  | BatteryModules |  |  | BatteryModules |  | observed |
|  | BatteryPacks |  |  | BatteryPacks |  | observed |
|  | BatteryV |  |  | BatteryV |  | observed |
|  | BatteryV_to |  |  | BatteryV_to |  | observed |
|  | BedLengthIN |  |  | BedLengthIN |  | observed |
|  | BlindSpotIntervention |  |  | BlindSpotIntervention |  | observed |
|  | BlindSpotMon |  |  | BlindSpotMon |  | observed |
|  | BodyCabType |  |  | BodyCabType |  | observed |
|  | BrakeSystemDesc |  |  | BrakeSystemDesc |  | observed |
|  | BusFloorConfigType |  |  | BusFloorConfigType |  | observed |
|  | BusLength |  |  | BusLength |  | observed |
|  | CAN_AACN |  |  | CAN_AACN |  | observed |
|  | CIB |  |  | CIB |  | observed |
|  | CashForClunkers |  |  | CashForClunkers |  | observed |
|  | CombinedBrakingSystem |  |  | CombinedBrakingSystem |  | observed |
|  | CurbWeightLB |  |  | CurbWeightLB |  | observed |
|  | DaytimeRunningLight |  |  | DaytimeRunningLight |  | observed |
|  | DriverAssist |  |  | DriverAssist |  | observed |
|  | DynamicBrakeSupport |  |  | DynamicBrakeSupport |  | observed |
|  | EDR |  |  | EDR |  | observed |
|  | ESC |  |  | ESC |  | observed |
|  | EngineCycles |  |  | EngineCycles |  | observed |
|  | EngineCylinders |  |  | EngineCylinders |  | observed |
|  | EngineHP |  |  | EngineHP |  | observed |
|  | EngineHP_to |  |  | EngineHP_to |  | observed |
|  | EngineKW |  |  | EngineKW |  | observed |
|  | ForwardCollisionWarning |  |  | ForwardCollisionWarning |  | observed |
|  | FuelInjectionType |  |  | FuelInjectionType |  | observed |
|  | GCWR |  |  | GCWR |  | observed |
|  | GCWR_to |  |  | GCWR_to |  | observed |
|  | GVWR |  |  | GVWR |  | observed |
|  | GVWR_to |  |  | GVWR_to |  | observed |
|  | LaneDepartureWarning |  |  | LaneDepartureWarning |  | observed |
|  | LaneKeepSystem |  |  | LaneKeepSystem |  | observed |
|  | LowerBeamHeadlampLightSource |  |  | LowerBeamHeadlampLightSource |  | observed |
|  | MakeID |  |  | MakeID |  | observed |
|  | Manufacturer |  |  | Manufacturer |  | observed |
|  | ManufacturerId |  |  | ManufacturerId |  | observed |
|  | ModelID |  |  | ModelID |  | observed |
|  | NCSAMapExcApprovedBy |  |  | NCSAMapExcApprovedBy |  | observed |
|  | NCSAMapExcApprovedOn |  |  | NCSAMapExcApprovedOn |  | observed |
|  | NCSAMappingException |  |  | NCSAMappingException |  | observed |
|  | ParkAssist |  |  | ParkAssist |  | observed |
|  | PedestrianAutomaticEmergencyBraking |  |  | PedestrianAutomaticEmergencyBraking |  | observed |
|  | RearVisibilitySystem |  |  | RearVisibilitySystem |  | observed |
|  | SAEAutomationLevel |  |  | SAEAutomationLevel |  | observed |
|  | SeatBeltsAll |  |  | SeatBeltsAll |  | observed |
|  | SeatRows |  |  | SeatRows |  | observed |
|  | Seats |  |  | Seats |  | observed |
|  | TPMS |  |  | TPMS |  | observed |
|  | TrackWidth |  |  | TrackWidth |  | observed |
|  | TrailerLength |  |  | TrailerLength |  | observed |
|  | TrailerType |  |  | TrailerType |  | observed |
|  | VIN |  |  | VIN |  | observed |
|  | WheelBaseLong |  |  | WheelBaseLong |  | observed |
|  | WheelBaseShort |  |  | WheelBaseShort |  | observed |
|  | WheelSizeFront |  |  | WheelSizeFront |  | observed |
|  | WheelSizeRear |  |  | WheelSizeRear |  | observed |
|  | Wheels |  |  | Wheels |  | observed |
